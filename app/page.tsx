'use client';

import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, X, ChevronRight, ChevronLeft, ImageIcon } from 'lucide-react';
import { ProcessingPopupAd } from '@/components/ads/ProcessingPopupAd';
import { saveTattooUrls } from '@/lib/session';
import { getWorkerUrl } from '@/lib/workerUrl';
import { normalizeImageFile } from '@/lib/imageUpload';

type SelectedItem = { file: File; previewUrl: string };
type Phase = 'select' | 'review';

export default function TattooUploadPage() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>('select');
  const [selected, setSelected] = useState<SelectedItem[]>([]);
  const [cutouts, setCutouts] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addFiles = useCallback(async (files: FileList | null) => {
    if (!files) return;

    const imageFiles = Array.from(files).filter((f) => !f.type || f.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      setError('The selected file is not recognized as an image.');
      return;
    }

    setError(null);

    for (const file of imageFiles) {
      try {
        const normalizedFile = await normalizeImageFile(file);
        const previewUrl = await readAsDataURL(normalizedFile);
        setSelected((prev) => [...prev, { file: normalizedFile, previewUrl }]);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        setError(msg);
      }
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      void addFiles(e.dataTransfer.files);
    },
    [addFiles],
  );

  const handleProcess = async () => {
    if (selected.length === 0 || isProcessing) return;
    setIsProcessing(true);
    setError(null);
    const workerUrl = getWorkerUrl();

    try {
      const results = await Promise.all(
        selected.map(async ({ file }) => {
          const formData = new FormData();
          formData.append('image', file);
          const res = await fetch(`${workerUrl}/process/tattoo-direct`, { method: 'POST', body: formData });
          const rawText = await res.text();
          let data: { cutout_b64?: string; detail?: string } = {};
          try {
            data = rawText ? (JSON.parse(rawText) as { cutout_b64?: string; detail?: string }) : {};
          } catch {
            throw new Error(`Worker returned a non-JSON response (${res.status}): ${rawText.slice(0, 180) || 'empty body'}`);
          }
          if (!res.ok || !data.cutout_b64) throw new Error(data.detail ?? `Upload failed (${res.status})`);
          return `data:image/png;base64,${data.cutout_b64}`;
        }),
      );

      setCutouts(results);
      setPhase('review');
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const detailedMessage = msg === 'Failed to fetch'
        ? `Failed to fetch from ${workerUrl}. The worker may be down, blocked by CORS, or returning a 5xx error.`
        : msg;
      setError(detailedMessage);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleConfirm = () => {
    if (cutouts.length === 0) return;
    saveTattooUrls(cutouts);
    router.push('/body');
  };

  const handleBackToSelect = () => {
    setPhase('select');
    setCutouts([]);
    setError(null);
  };

  const removeAt = (index: number) => {
    if (phase === 'review') {
      setCutouts((prev) => {
        const next = prev.filter((_, j) => j !== index);
        if (next.length === 0) {
          setSelected((s) => s.filter((_, j) => j !== index));
          setPhase('select');
        } else {
          setSelected((s) => s.filter((_, j) => j !== index));
        }
        return next;
      });
    } else {
      setSelected((prev) => prev.filter((_, j) => j !== index));
    }
  };

  const isReview = phase === 'review';

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-[#222]">
        <span className="text-xl font-bold tracking-tight">ink<span className="text-[#2291ff]">PEEK</span></span>
        <div className="flex items-center gap-2 text-sm text-[#888]">
          <span className="text-[#f5f5f5]">1</span>
          <span className="text-[#888]">Upload Tattoo</span>
          <ChevronRight size={14} className="text-[#444]" />
          <span>2</span>
          <span>Upload Body Photo</span>
          <ChevronRight size={14} className="text-[#444]" />
          <span>3</span>
          <span>Preview</span>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 gap-8 max-w-2xl mx-auto w-full">
        <div className="text-center">
          {isReview ? (
            <>
              <h1 className="text-3xl font-bold mb-2">Confirm Your Cutouts</h1>
              <p className="text-[#888]">Backgrounds removed. Looks good? Continue to upload your body photo.</p>
            </>
          ) : (
            <>
              <h1 className="text-3xl font-bold mb-2">Upload Your Tattoo Design</h1>
              <p className="text-[#888]">Pick the designs you want, confirm the previews, then press Continue to remove backgrounds.</p>
            </>
          )}
        </div>

        {/* Drop zone — only in select phase */}
        {!isReview && (
          <div
            className={`relative w-full border-2 border-dashed rounded-2xl p-12 flex flex-col items-center gap-4 cursor-pointer transition-colors ${isDragging ? 'border-[#2291ff] bg-[#2291ff]/5' : 'border-[#333] hover:border-[#444]'}`}
            onDrop={handleDrop}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
          >
            <input
              id="tattoo-file-input"
              type="file"
              accept="image/*"
              multiple
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              onChange={(e) => {
                void addFiles(e.target.files);
                e.target.value = '';
              }}
            />
            <div className="w-14 h-14 rounded-full bg-[#1a1a1a] flex items-center justify-center">
              <Upload size={24} className="text-[#2291ff]" />
            </div>
            <div className="text-center">
              <p className="font-medium">Drop tattoo images here</p>
              <p className="text-sm text-[#888] mt-1">or click to browse · PNG, JPG, WEBP</p>
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="w-full p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* Preview grid */}
        {((isReview && cutouts.length > 0) || (!isReview && selected.length > 0)) && (
          <div className="w-full">
            <p className="text-sm text-[#888] mb-3">
              {isReview
                ? `${cutouts.length} cutout${cutouts.length > 1 ? 's' : ''} ready`
                : `${selected.length} design${selected.length > 1 ? 's' : ''} selected`}
            </p>
            <div className="grid grid-cols-4 gap-3">
              {(isReview ? cutouts : selected.map((s) => s.previewUrl)).map((url, i) => (
                <div
                  key={i}
                  className={`relative aspect-square rounded-xl overflow-hidden group ${isReview ? 'bg-[#1a1a1a]' : 'bg-white'}`}
                >
                  <img src={url} alt={`Tattoo ${i + 1}`} className="w-full h-full object-contain p-2" />
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); removeAt(i); }}
                    className="absolute top-1 right-1 w-6 h-6 bg-black/70 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
              {/* Add more — only in select phase */}
              {!isReview && (
                <label className="relative aspect-square bg-[#111] rounded-xl border border-dashed border-[#333] flex flex-col items-center justify-center gap-1 hover:border-[#2291ff] transition-colors cursor-pointer overflow-hidden">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    onChange={(e) => {
                      void addFiles(e.target.files);
                      e.target.value = '';
                    }}
                  />
                  <ImageIcon size={20} className="text-[#555]" />
                  <span className="text-xs text-[#555]">Add more</span>
                </label>
              )}
            </div>
          </div>
        )}

        {/* CTA */}
        {isReview ? (
          <div className="flex gap-3 w-full max-w-sm">
            <button
              type="button"
              onClick={handleBackToSelect}
              className="flex items-center gap-2 px-6 py-3.5 border border-[#333] rounded-full font-medium hover:border-[#555] transition-colors"
            >
              <ChevronLeft size={18} />
              Back
            </button>
            <button
              type="button"
              disabled={cutouts.length === 0}
              onClick={handleConfirm}
              className="flex-1 flex items-center justify-center gap-2 px-8 py-3.5 bg-[#2291ff] rounded-full font-semibold text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#1a7ae0] transition-colors"
            >
              Continue
              <ChevronRight size={18} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={selected.length === 0 || isProcessing}
            onClick={handleProcess}
            className="flex items-center gap-2 px-8 py-3.5 bg-[#2291ff] rounded-full font-semibold text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#1a7ae0] transition-colors"
          >
            Continue
            <ChevronRight size={18} />
          </button>
        )}
      </main>

      {isProcessing && (
        <ProcessingPopupAd
          message={selected.length > 1
            ? `Removing backgrounds from ${selected.length} designs — this takes a few seconds...`
            : 'Removing background — this takes a few seconds...'}
        />
      )}
    </div>
  );
}

function readAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result;
      if (typeof result === 'string') resolve(result);
      else reject(new Error('FileReader did not return a string.'));
    };
    reader.onerror = () => reject(reader.error ?? new Error('FileReader failed.'));
    reader.readAsDataURL(file);
  });
}
