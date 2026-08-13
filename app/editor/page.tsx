'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronUp, ChevronDown, Plus, Trash2, Download, Loader2, Sparkles } from 'lucide-react';
import { ThreeCanvas } from '@/components/three/ThreeCanvas';
import { Header } from '@/components/Header';
import { BlendIfSlider } from '@/components/BlendIfSlider';
import { useEditorStore } from '@/store/editorStore';
import { normalizeImageFile } from '@/lib/imageUpload';
import { removeBackground, preloadBgRemoval } from '@/lib/bgRemoval';
import { computeAutoBlendIf } from '@/lib/blendIf';
import { saveBlob } from '@/lib/download';

export default function EditorPage() {
  const router = useRouter();
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const [canvasEl, setCanvasEl] = useState<HTMLCanvasElement | null>(null);
  const [canvasScale, setCanvasScale] = useState(1);
  const [processingCount, setProcessingCount] = useState(0);
  const [addError, setAddError] = useState<string | null>(null);
  const [isAutoApplying, setIsAutoApplying] = useState(false);
  const [autoApplyError, setAutoApplyError] = useState<string | null>(null);
  const [blendCollapsed, setBlendCollapsed] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const bodyImageUrl = useEditorStore((s) => s.bodyImageUrl);
  const skinMaskUrl = useEditorStore((s) => s.skinMaskUrl);
  const canvasWidth = useEditorStore((s) => s.canvasWidth);
  const canvasHeight = useEditorStore((s) => s.canvasHeight);
  const layers = useEditorStore((s) => s.layers);
  const selectedId = useEditorStore((s) => s.selectedId);
  const selectLayer = useEditorStore((s) => s.selectLayer);
  const addLayer = useEditorStore((s) => s.addLayer);
  const removeLayer = useEditorStore((s) => s.removeLayer);
  const reorderLayer = useEditorStore((s) => s.reorderLayer);
  const toggleRealismMode = useEditorStore((s) => s.toggleRealismMode);
  const setBlendIf = useEditorStore((s) => s.setBlendIf);

  const selectedLayer = layers.find((l) => l.id === selectedId) ?? null;

  useEffect(() => {
    if (!bodyImageUrl) router.replace('/');
  }, [bodyImageUrl, router]);

  // Warm up the background-removal model for the editor's "Add Tattoo".
  useEffect(() => {
    preloadBgRemoval();
  }, []);

  useEffect(() => {
    const update = () => {
      const el = canvasContainerRef.current;
      if (!el) return;
      const { width, height } = el.getBoundingClientRect();
      if (width > 0 && height > 0) {
        const isMobile = window.innerWidth < 768;
        const scale = isMobile
          ? Math.min(1, width / canvasWidth)
          : Math.min(1, width / canvasWidth, height / canvasHeight);
        setCanvasScale(scale);
      }
    };

    update();

    const ro = new ResizeObserver(update);
    if (canvasContainerRef.current) ro.observe(canvasContainerRef.current);
    return () => ro.disconnect();
  }, [canvasWidth, canvasHeight]);

  const handleAddFiles = useCallback((files: FileList | null) => {
    if (!files) return;
    const imageFiles = Array.from(files).filter((f) => !f.type || f.type.startsWith('image/'));
    if (imageFiles.length === 0) return;

    setAddError(null);
    setProcessingCount((n) => n + imageFiles.length);

    // Background removal runs in the browser; the shared model session
    // processes one image at a time.
    void (async () => {
      for (const file of imageFiles) {
        try {
          const normalizedFile = await normalizeImageFile(file);
          const cutout = await removeBackground(normalizedFile);
          addLayer(cutout);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          setAddError(`Background removal failed: ${msg}`);
        } finally {
          setProcessingCount((n) => n - 1);
        }
      }
    })();
  }, [addLayer]);

  const handleDownload = useCallback(async () => {
    if (!canvasEl || !bodyImageUrl || isDownloading) return;
    setDownloadError(null);
    setIsDownloading(true);
    try {
      const composite = document.createElement('canvas');
      composite.width = canvasWidth;
      composite.height = canvasHeight;
      const ctx = composite.getContext('2d');
      if (!ctx) throw new Error('Could not create the export canvas.');

      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error('Could not read the body photo.'));
        image.src = bodyImageUrl;
      });

      const bodyAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = canvasWidth / canvasHeight;
      let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
      if (bodyAspect > canvasAspect) {
        sw = img.naturalHeight * canvasAspect;
        sx = (img.naturalWidth - sw) / 2;
      } else {
        sh = img.naturalWidth / canvasAspect;
        sy = (img.naturalHeight - sh) / 2;
      }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvasWidth, canvasHeight);
      // Mirrors the preview, where the WebGL canvas sits over the body photo
      // with CSS mixBlendMode: 'multiply'.
      ctx.globalCompositeOperation = 'multiply';
      ctx.drawImage(canvasEl, 0, 0, canvasWidth, canvasHeight);

      // A blob URL, not a data URL: mobile browsers (iOS Safari especially)
      // show the download prompt for a multi-megabyte `data:` href and then
      // silently drop the download. Blob URLs stream to disk instead.
      const blob = await new Promise<Blob | null>((resolve) => {
        composite.toBlob(resolve, 'image/png');
      });
      if (!blob) throw new Error('Could not encode the image.');
      await saveBlob(blob, 'inkpeek-tattoo.png');
    } catch (err) {
      setDownloadError(err instanceof Error ? err.message : 'Download failed.');
    } finally {
      setIsDownloading(false);
    }
  }, [canvasEl, bodyImageUrl, canvasWidth, canvasHeight, isDownloading]);

  const handleAutoBlendIf = useCallback(async () => {
    setAutoApplyError(null);
    if (!bodyImageUrl) { setAutoApplyError('A body photo is required.'); return; }
    if (!skinMaskUrl) { setAutoApplyError('Auto apply needs a skin mask.'); return; }
    if (!selectedLayer) { setAutoApplyError('Select a tattoo layer first.'); return; }

    setIsAutoApplying(true);
    try {
      const result = await computeAutoBlendIf({
        bodyImageUrl,
        skinMaskUrl,
        layer: selectedLayer,
        canvasWidth,
        canvasHeight,
      });
      if (!result) throw new Error('Not enough skin found under the tattoo.');
      if (!selectedLayer.isRealismMode) toggleRealismMode(selectedLayer.id);
      setBlendIf(selectedLayer.id, result.a, result.b, result.c, result.d);
    } catch (err) {
      setAutoApplyError(err instanceof Error ? err.message : 'Auto blend failed.');
    } finally {
      setIsAutoApplying(false);
    }
  }, [bodyImageUrl, skinMaskUrl, selectedLayer, canvasWidth, canvasHeight, toggleRealismMode, setBlendIf]);

  const sorted = [...layers].sort((a, b) => a.orderIndex - b.orderIndex);

  const layerList = (
    <div className="flex flex-col gap-1">
      <p className="text-xs text-[#a1a1aa] uppercase tracking-wider px-1">Layers</p>
      {[...sorted].reverse().map((layer, reversedIdx) => {
        const originalIdx = sorted.length - 1 - reversedIdx;
        const isSelected = layer.id === selectedId;
        return (
          <div
            key={layer.id}
            className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${isSelected ? 'bg-[#f19a3e]/15 border border-[#f19a3e]/50' : 'bg-[#232329] border border-transparent hover:border-white/15'}`}
            onClick={() => selectLayer(isSelected ? null : layer.id)}
          >
            <div className="w-10 h-10 rounded-md bg-checkerboard overflow-hidden shrink-0 flex items-center justify-center">
              <img src={layer.imageUrl} alt="" className="w-full h-full object-contain" />
            </div>
            <span className="flex-1 text-xs text-[#a1a1aa] truncate">Layer {layer.orderIndex + 1}</span>
            <div className="flex flex-col gap-0.5">
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); reorderLayer(layer.id, 'up'); }}
                disabled={originalIdx === sorted.length - 1}
                className="p-0.5 text-[#a1a1aa] hover:text-[#fafafa] disabled:opacity-20 transition-colors"
                aria-label="Move layer up"
              >
                <ChevronUp size={12} />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); reorderLayer(layer.id, 'down'); }}
                disabled={originalIdx === 0}
                className="p-0.5 text-[#a1a1aa] hover:text-[#fafafa] disabled:opacity-20 transition-colors"
                aria-label="Move layer down"
              >
                <ChevronDown size={12} />
              </button>
            </div>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); removeLayer(layer.id); }}
              className="p-1 text-[#a1a1aa] hover:text-red-400 transition-colors"
              aria-label="Delete layer"
            >
              <Trash2 size={13} />
            </button>
          </div>
        );
      })}
    </div>
  );

  const blendPanel = bodyImageUrl && selectedLayer && (
    <div className="flex flex-col gap-3 border-t border-white/10 pt-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#fafafa]">Blend</p>
          <p className="text-[10px] uppercase tracking-wider text-[#71717a]">Underlying Layer</p>
        </div>
        <div className="flex items-center gap-2">
          {selectedLayer.isRealismMode && (
            <button
              type="button"
              onClick={() => setBlendCollapsed((v) => !v)}
              className="rounded-md p-1.5 text-[#a1a1aa] hover:text-[#fafafa] transition-colors"
              aria-label={blendCollapsed ? 'Show blend slider' : 'Hide blend slider'}
              aria-expanded={!blendCollapsed}
            >
              {blendCollapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
            </button>
          )}
          <button
            type="button"
            onClick={() => { if (!selectedLayer.isRealismMode) setBlendCollapsed(false); toggleRealismMode(selectedLayer.id); }}
            className={`rounded-md px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors ${
              selectedLayer.isRealismMode
                ? 'bg-[#f19a3e] text-[#053c5e] hover:bg-[#e8882a]'
                : 'bg-[#232329] text-[#a1a1aa] hover:text-[#fafafa]'
            }`}
          >
            {selectedLayer.isRealismMode ? 'On' : 'Off'}
          </button>
        </div>
      </div>

      {selectedLayer.isRealismMode && !blendCollapsed && (
        <>
          <button
            type="button"
            onClick={handleAutoBlendIf}
            disabled={isAutoApplying || !skinMaskUrl}
            className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#232329] border border-white/10 rounded-lg text-xs font-bold uppercase tracking-wider text-[#f19a3e] hover:bg-[#2a2a31] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {isAutoApplying ? <Loader2 size={13} className="animate-spin" /> : <Sparkles size={13} />}
            {isAutoApplying ? 'Applying...' : 'Auto Apply'}
          </button>
          {autoApplyError && <p className="text-[11px] text-red-400">{autoApplyError}</p>}
          <BlendIfSlider
            shadowFadeStart={selectedLayer.shadowFadeStart}
            shadowFadeEnd={selectedLayer.shadowFadeEnd}
            highlightFadeStart={selectedLayer.highlightFadeStart}
            highlightFadeEnd={selectedLayer.highlightFadeEnd}
            onChange={(a, b, c, d) => setBlendIf(selectedLayer.id, a, b, c, d)}
          />
        </>
      )}
    </div>
  );

  return (
    <div className="hero-plus-dark text-[#fafafa] min-h-screen flex flex-col">
      {/* Full-screen editor tool */}
      <div className="flex h-[100dvh] flex-col overflow-hidden">
      <Header
        step={3}
        dark
        right={
          <button
            type="button"
            onClick={() => router.push('/body')}
            className="flex items-center gap-1 text-xs font-bold text-[#a1a1aa] hover:text-[#fafafa] transition-colors"
          >
            <ChevronLeft size={16} />
            Back
          </button>
        }
      />

      {/* Main */}
      <main className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {/* Canvas */}
        <div
          ref={canvasContainerRef}
          className="flex-1 flex items-center justify-center md:overflow-hidden overflow-y-auto min-h-0 min-w-0 bg-[#161619]"
        >
          <div style={{ width: canvasWidth * canvasScale, height: canvasHeight * canvasScale, flexShrink: 0 }}>
            <div style={{ transform: `scale(${canvasScale})`, transformOrigin: 'top left' }}>
              <ThreeCanvas onCanvasReady={setCanvasEl} canvasScale={canvasScale} />
            </div>
          </div>
        </div>

        {/* Right Sidebar — desktop only */}
        <aside className="hidden lg:flex w-72 shrink-0 flex-col gap-4 p-4 overflow-y-auto border-l border-white/10 bg-[#1b1b1f]">
          <div className="relative flex items-center justify-center gap-2 w-full py-3 bg-[#232329] border border-dashed border-white/15 rounded-xl hover:border-[#f19a3e] hover:text-[#f19a3e] transition-colors text-sm font-medium cursor-pointer">
            <input
              type="file"
              accept="image/*"
              multiple
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={(e) => { handleAddFiles(e.target.files); if (e.target) e.target.value = ''; }}
            />
            <Plus size={16} className="pointer-events-none" />
            <span className="pointer-events-none">Add Tattoo</span>
          </div>

          {processingCount > 0 && (
            <div className="flex items-center gap-2 text-xs text-[#a1a1aa]">
              <Loader2 size={13} className="animate-spin" />
              Removing background{processingCount > 1 ? ` (${processingCount})` : ''}...
            </div>
          )}
          {addError && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs">
              {addError}
            </div>
          )}

          {sorted.length > 0 && layerList}

          {blendPanel}

          <div className="mt-auto flex flex-col gap-2">
            {downloadError && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs">
                {downloadError}
              </div>
            )}
            <button
              type="button"
              disabled={!canvasEl || layers.length === 0 || isDownloading}
              onClick={handleDownload}
              className="flex items-center justify-center gap-2 w-full py-3 bg-[#f19a3e] rounded-xl font-bold text-[#053c5e] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#e8882a] transition-colors text-sm"
            >
              {isDownloading
                ? <><Loader2 size={16} className="animate-spin" />Saving...</>
                : <><Download size={16} />Download PNG</>}
            </button>
          </div>
        </aside>

        {/* Mobile controls — mobile only */}
        <div className="lg:hidden shrink-0 border-t border-white/10 bg-[#1b1b1f]">
          {/* Action row */}
          <div className="flex gap-2 p-3">
            <div className="relative flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#232329] border border-dashed border-white/15 rounded-xl text-sm font-medium hover:border-[#f19a3e] hover:text-[#f19a3e] transition-colors cursor-pointer">
              <input
                type="file"
                accept="image/*"
                multiple
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={(e) => { handleAddFiles(e.target.files); if (e.target) e.target.value = ''; }}
              />
              {processingCount > 0
                ? <><Loader2 size={14} className="animate-spin pointer-events-none" /><span className="pointer-events-none">Processing...</span></>
                : <><Plus size={14} className="pointer-events-none" /><span className="pointer-events-none">Add Tattoo</span></>}
            </div>
            <button
              type="button"
              disabled={!canvasEl || layers.length === 0 || isDownloading}
              onClick={handleDownload}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#f19a3e] rounded-xl font-bold text-[#053c5e] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#e8882a] transition-colors text-sm"
            >
              {isDownloading
                ? <><Loader2 size={14} className="animate-spin" />Saving...</>
                : <><Download size={14} />Download</>}
            </button>
          </div>

          {/* Error */}
          {(addError || downloadError) && (
            <div className="mx-3 mb-2 p-2.5 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs">
              {addError ?? downloadError}
            </div>
          )}

          {/* Layer thumbnails horizontal scroll */}
          {sorted.length > 0 && (
            <div className="flex gap-2 overflow-x-auto px-3 pb-3 scrollbar-none">
              {[...sorted].reverse().map((layer) => {
                const isSelected = layer.id === selectedId;
                return (
                  <div
                    key={layer.id}
                    onClick={() => selectLayer(isSelected ? null : layer.id)}
                    className={`relative shrink-0 w-14 h-14 rounded-lg overflow-hidden cursor-pointer border-2 transition-colors ${isSelected ? 'border-[#f19a3e]' : 'border-transparent'}`}
                  >
                    <img src={layer.imageUrl} alt="" className="w-full h-full object-contain bg-checkerboard p-1" />
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); removeLayer(layer.id); }}
                      className="absolute top-0.5 right-0.5 w-4 h-4 bg-black/70 rounded-full flex items-center justify-center"
                      aria-label="Delete layer"
                    >
                      <Trash2 size={8} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {blendPanel && <div className="px-3 pb-3">{blendPanel}</div>}
        </div>
      </main>
      </div>

      {/* Helpful content — how to use the editor */}
      <section className="w-full max-w-3xl mx-auto px-6 py-16 border-t border-white/10">
        <h2 className="text-lg font-bold text-[#fafafa] mb-3">Using the editor</h2>
        <p className="text-sm text-[#a1a1aa] leading-relaxed mb-4">
          The preview is fully editable — position the design exactly where you
          want it and fine-tune how it sits on your skin before you download.
        </p>
        <ul className="flex flex-col gap-2.5 text-sm text-[#a1a1aa] leading-relaxed list-none">
          <li className="pl-4 border-l border-white/10">
            Drag the tattoo to move it, and use the corner handles to scale and
            rotate it to the right size.
          </li>
          <li className="pl-4 border-l border-white/10">
            Add more than one design with &ldquo;Add Tattoo,&rdquo; then reorder
            them using the up and down arrows in the layer list.
          </li>
          <li className="pl-4 border-l border-white/10">
            Turn on <span className="font-semibold text-[#fafafa]">Blend</span> to
            fade the design into your skin&apos;s natural light and shadow for a
            realistic look — &ldquo;Auto Apply&rdquo; sets it automatically from
            your photo.
          </li>
          <li className="pl-4 border-l border-white/10">
            Download a PNG anytime. Your photos and designs stay in your browser
            session and aren&apos;t stored by inkPEEK.
          </li>
        </ul>
      </section>
    </div>
  );
}
