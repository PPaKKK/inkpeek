'use client';

import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, X, ChevronRight, ChevronLeft, ImageIcon } from 'lucide-react';
import { ProcessingPopupAd } from '@/components/ads/ProcessingPopupAd';
import { Header } from '@/components/Header';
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
      <Header step={1} />

      {/* Main */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16 gap-10 max-w-2xl mx-auto w-full">
        <div className="text-center flex flex-col gap-3">
          {isReview ? (
            <>
              <h1 className="text-4xl text-[#f0f0f0]">Confirm Your Cutouts</h1>
              <p className="text-[#7ab0c8] text-xs leading-relaxed">
                Backgrounds removed. Looks good? Continue to upload your body photo.
              </p>
            </>
          ) : (
            <>
              <h1 className="text-4xl text-[#f0f0f0]">Upload Your Tattoo</h1>
              <p className="text-[#7ab0c8] text-xs leading-relaxed">
                Pick the designs you want, confirm the previews, then press Continue.
              </p>
            </>
          )}
        </div>

        {/* Drop zone — only in select phase */}
        {!isReview && (
          <div
            className={`relative w-full border border-dashed rounded-2xl p-14 flex flex-col items-center gap-5 cursor-pointer transition-colors bg-[#064571] ${isDragging ? 'border-[#f19a3e] bg-[#f19a3e]/5' : 'border-[#0d5a8a] hover:border-[#5a9fc0]'}`}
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
            <div className="w-12 h-12 rounded-xl bg-[#053c5e] border border-[#0d5a8a] flex items-center justify-center">
              <Upload size={20} className="text-[#f19a3e]" />
            </div>
            <div className="text-center flex flex-col gap-1">
              <p className="text-sm font-bold text-[#f0f0f0]">Drop tattoo images here</p>
              <p className="text-xs text-[#3d7a9a]">or click to browse · PNG, JPG, WEBP</p>
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="w-full p-4 bg-red-900/20 border border-red-700/30 rounded-xl text-red-400 text-xs">
            {error}
          </div>
        )}

        {/* Preview grid */}
        {((isReview && cutouts.length > 0) || (!isReview && selected.length > 0)) && (
          <div className="w-full flex flex-col gap-3">
            <p className="text-xs text-[#3d7a9a] uppercase tracking-widest">
              {isReview
                ? `${cutouts.length} cutout${cutouts.length > 1 ? 's' : ''} ready`
                : `${selected.length} design${selected.length > 1 ? 's' : ''} selected`}
            </p>
            <div className="grid grid-cols-4 gap-3">
              {(isReview ? cutouts : selected.map((s) => s.previewUrl)).map((url, i) => (
                <div
                  key={i}
                  className={`relative aspect-square rounded-xl overflow-hidden group border border-[#0d5a8a] ${isReview ? 'bg-[#042f4d]' : 'bg-[#064571]'}`}
                >
                  <img src={url} alt={`Tattoo ${i + 1}`} className="w-full h-full object-contain p-2" />
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); removeAt(i); }}
                    className="absolute top-1 right-1 w-6 h-6 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={12} className="text-white" />
                  </button>
                </div>
              ))}
              {/* Add more — only in select phase */}
              {!isReview && (
                <label className="relative aspect-square bg-[#042f4d] rounded-xl border border-dashed border-[#0d5a8a] flex flex-col items-center justify-center gap-1.5 hover:border-[#f19a3e] transition-colors cursor-pointer overflow-hidden">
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
                  <ImageIcon size={18} className="text-[#3d7a9a]" />
                  <span className="text-xs text-[#3d7a9a]">Add more</span>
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
              className="flex items-center gap-2 px-6 py-3 border border-[#0d5a8a] bg-transparent rounded-xl text-xs font-bold text-[#7ab0c8] hover:border-[#5a9fc0] hover:text-[#f0f0f0] transition-colors"
            >
              <ChevronLeft size={14} />
              Back
            </button>
            <button
              type="button"
              disabled={cutouts.length === 0}
              onClick={handleConfirm}
              className="flex-1 flex items-center justify-center gap-2 px-8 py-3 bg-[#f19a3e] rounded-xl text-xs font-bold text-[#053c5e] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#e8882a] transition-colors"
            >
              Continue
              <ChevronRight size={14} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={selected.length === 0 || isProcessing}
            onClick={handleProcess}
            className="flex items-center gap-2 px-8 py-3 bg-[#f19a3e] rounded-xl text-xs font-bold text-[#053c5e] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#e8882a] transition-colors"
          >
            Continue
            <ChevronRight size={14} />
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
