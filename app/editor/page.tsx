'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronUp, ChevronDown, Plus, Trash2, Download, Loader2 } from 'lucide-react';
import { ThreeCanvas } from '@/components/three/ThreeCanvas';
import { TopBannerAd } from '@/components/ads/TopBannerAd';
import { BottomBannerAd } from '@/components/ads/BottomBannerAd';
import { LeftSidebarAd } from '@/components/ads/LeftSidebarAd';
import { SidebarAd } from '@/components/ads/SidebarAd';
import { useEditorStore } from '@/store/editorStore';
import { getWorkerUrl } from '@/lib/workerUrl';
import { normalizeImageFile } from '@/lib/imageUpload';

export default function EditorPage() {
  const router = useRouter();
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const [canvasEl, setCanvasEl] = useState<HTMLCanvasElement | null>(null);
  const [canvasScale, setCanvasScale] = useState(1);
  const [processingCount, setProcessingCount] = useState(0);
  const [addError, setAddError] = useState<string | null>(null);

  const bodyImageUrl = useEditorStore((s) => s.bodyImageUrl);
  const canvasWidth = useEditorStore((s) => s.canvasWidth);
  const canvasHeight = useEditorStore((s) => s.canvasHeight);
  const layers = useEditorStore((s) => s.layers);
  const selectedId = useEditorStore((s) => s.selectedId);
  const selectLayer = useEditorStore((s) => s.selectLayer);
  const addLayer = useEditorStore((s) => s.addLayer);
  const removeLayer = useEditorStore((s) => s.removeLayer);
  const reorderLayer = useEditorStore((s) => s.reorderLayer);

  useEffect(() => {
    if (!bodyImageUrl) router.replace('/');
  }, [bodyImageUrl, router]);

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

    const workerUrl = getWorkerUrl();
    imageFiles.forEach((file) => {
      normalizeImageFile(file)
        .then((normalizedFile) => {
          const formData = new FormData();
          formData.append('image', normalizedFile);
          return fetch(`${workerUrl}/process/tattoo-direct`, { method: 'POST', body: formData });
        })
        .then(async (res) => {
          const data = await res.json() as { cutout_b64?: string; detail?: string };
          if (!res.ok || !data.cutout_b64) throw new Error(data.detail ?? 'Upload failed');
          addLayer(`data:image/png;base64,${data.cutout_b64}`);
        })
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          setAddError(msg === 'Failed to fetch' ? 'Failed to fetch — is the worker running?' : msg);
        })
        .finally(() => { setProcessingCount((n) => n - 1); });
    });
  }, [addLayer]);

  const handleDownload = useCallback(() => {
    if (!canvasEl || !bodyImageUrl) return;
    const composite = document.createElement('canvas');
    composite.width = canvasWidth;
    composite.height = canvasHeight;
    const ctx = composite.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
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
      ctx.globalCompositeOperation = 'multiply';
      ctx.drawImage(canvasEl, 0, 0, canvasWidth, canvasHeight);

      const link = document.createElement('a');
      link.download = 'inkpeek-tattoo.png';
      link.href = composite.toDataURL('image/png');
      link.click();
    };
    img.src = bodyImageUrl;
  }, [canvasEl, bodyImageUrl, canvasWidth, canvasHeight]);

  const sorted = [...layers].sort((a, b) => a.orderIndex - b.orderIndex);

  const layerList = (
    <div className="flex flex-col gap-1">
      <p className="text-xs text-[#555] uppercase tracking-wider px-1">Layers</p>
      {[...sorted].reverse().map((layer, reversedIdx) => {
        const originalIdx = sorted.length - 1 - reversedIdx;
        const isSelected = layer.id === selectedId;
        return (
          <div
            key={layer.id}
            className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${isSelected ? 'bg-[#1a2a3a] border border-[#2291ff]/40' : 'bg-[#111] border border-transparent hover:border-[#333]'}`}
            onClick={() => selectLayer(isSelected ? null : layer.id)}
          >
            <div className="w-10 h-10 rounded-md bg-[#1a1a1a] overflow-hidden shrink-0 flex items-center justify-center">
              <img src={layer.imageUrl} alt="" className="w-full h-full object-contain" />
            </div>
            <span className="flex-1 text-xs text-[#888] truncate">Layer {layer.orderIndex + 1}</span>
            <div className="flex flex-col gap-0.5">
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); reorderLayer(layer.id, 'up'); }}
                disabled={originalIdx === sorted.length - 1}
                className="p-0.5 text-[#555] hover:text-[#f5f5f5] disabled:opacity-20 transition-colors"
                aria-label="Move layer up"
              >
                <ChevronUp size={12} />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); reorderLayer(layer.id, 'down'); }}
                disabled={originalIdx === 0}
                className="p-0.5 text-[#555] hover:text-[#f5f5f5] disabled:opacity-20 transition-colors"
                aria-label="Move layer down"
              >
                <ChevronDown size={12} />
              </button>
            </div>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); removeLayer(layer.id); }}
              className="p-1 text-[#555] hover:text-red-400 transition-colors"
              aria-label="Delete layer"
            >
              <Trash2 size={13} />
            </button>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-[#222] shrink-0">
        <span className="text-xl font-bold tracking-tight">
          ink<span className="text-[#2291ff]">PEEK</span>
        </span>
        <div className="hidden md:flex items-center gap-2 text-sm text-[#888]">
          <span>1</span><span>Upload Tattoo</span>
          <span className="text-[#444]">›</span>
          <span>2</span><span>Upload Body Photo</span>
          <span className="text-[#444]">›</span>
          <span className="text-[#f5f5f5]">3</span>
          <span className="text-[#f5f5f5]">Preview</span>
        </div>
        <button
          type="button"
          onClick={() => router.push('/body')}
          className="flex items-center gap-1 text-sm text-[#888] hover:text-[#f5f5f5] transition-colors"
        >
          <ChevronLeft size={16} />
          Back
        </button>
      </header>

      {/* Top Banner Ad — desktop only */}
      <div className="shrink-0 hidden md:block">
        <TopBannerAd />
      </div>

      {/* Main */}
      <main className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {/* Left Ad — desktop only */}
        <div className="shrink-0 hidden lg:flex">
          <LeftSidebarAd />
        </div>

        {/* Canvas */}
        <div
          ref={canvasContainerRef}
          className="flex-1 flex items-center justify-center md:overflow-hidden overflow-y-auto min-h-0 min-w-0"
        >
          <div style={{ width: canvasWidth * canvasScale, height: canvasHeight * canvasScale, flexShrink: 0 }}>
            <div style={{ transform: `scale(${canvasScale})`, transformOrigin: 'top left' }}>
              <ThreeCanvas onCanvasReady={setCanvasEl} canvasScale={canvasScale} />
            </div>
          </div>
        </div>

        {/* Right Sidebar — desktop only */}
        <aside className="hidden lg:flex w-72 shrink-0 flex-col gap-4 p-4 overflow-y-auto border-l border-[#222]">
          <div className="relative flex items-center justify-center gap-2 w-full py-3 bg-[#111] border border-dashed border-[#333] rounded-xl hover:border-[#2291ff] hover:text-[#2291ff] transition-colors text-sm font-medium cursor-pointer">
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
            <div className="flex items-center gap-2 text-xs text-[#888]">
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

          <button
            type="button"
            disabled={!canvasEl || layers.length === 0}
            onClick={handleDownload}
            className="mt-auto flex items-center justify-center gap-2 w-full py-3 bg-[#2291ff] rounded-xl font-semibold text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#1a7ae0] transition-colors text-sm"
          >
            <Download size={16} />
            Download PNG
          </button>

          <SidebarAd />
        </aside>

        {/* Mobile controls — mobile only */}
        <div className="lg:hidden shrink-0 border-t border-[#222] bg-[#0a0a0a]">
          {/* Action row */}
          <div className="flex gap-2 p-3">
            <div className="relative flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#111] border border-dashed border-[#333] rounded-xl text-sm font-medium hover:border-[#2291ff] hover:text-[#2291ff] transition-colors cursor-pointer">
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
              disabled={!canvasEl || layers.length === 0}
              onClick={handleDownload}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#2291ff] rounded-xl font-semibold text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#1a7ae0] transition-colors text-sm"
            >
              <Download size={14} />
              Download
            </button>
          </div>

          {/* Error */}
          {addError && (
            <div className="mx-3 mb-2 p-2.5 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs">
              {addError}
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
                    className={`relative shrink-0 w-14 h-14 rounded-lg overflow-hidden cursor-pointer border-2 transition-colors ${isSelected ? 'border-[#2291ff]' : 'border-transparent'}`}
                  >
                    <img src={layer.imageUrl} alt="" className="w-full h-full object-contain bg-[#1a1a1a] p-1" />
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
        </div>
      </main>

      {/* Bottom Banner Ad — desktop only */}
      <div className="shrink-0 hidden md:block">
        <BottomBannerAd />
      </div>

    </div>
  );
}
