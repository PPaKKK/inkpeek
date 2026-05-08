'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, X, ChevronRight, ImageIcon, Loader2 } from 'lucide-react';
import { saveTattooUrls } from '@/lib/session';
import { getWorkerUrl } from '@/lib/workerUrl';
import { normalizeImageFile } from '@/lib/imageUpload';

const PAGE_BUILD_MARKER = 'mobile-debug-1778158136';

export default function TattooUploadPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [tattooUrls, setTattooUrls] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [processingCount, setProcessingCount] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [uploadDebug, setUploadDebug] = useState<string | null>(null);
  const [runtimeError, setRuntimeError] = useState<string | null>(null);

  useEffect(() => {
    setUploadDebug('Uploader ready.');
  }, []);

  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      setRuntimeError(event.message || 'Unknown runtime error');
    };

    const handleRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason instanceof Error ? event.reason.message : String(event.reason);
      setRuntimeError(`Unhandled promise rejection: ${reason}`);
    };

    window.addEventListener('error', handleError);
    window.addEventListener('unhandledrejection', handleRejection);

    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener('unhandledrejection', handleRejection);
    };
  }, []);

  const addFiles = useCallback(async (files: FileList | null) => {
    if (!files) {
      setUploadDebug('No files were received from the picker.');
      return;
    }

    setUploadDebug(`Picker returned ${files.length} file(s).`);
    const imageFiles = Array.from(files).filter((f) => !f.type || f.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      setError('The selected file is not recognized as an image.');
      return;
    }

    setError(null);
    setProcessingCount((n) => n + imageFiles.length);

    const workerUrl = getWorkerUrl();

    imageFiles.forEach((file) => {
      setUploadDebug(`Selected ${file.name} (${file.type || 'unknown type'}, ${Math.round(file.size / 1024)} KB).`);
      normalizeImageFile(file)
        .then((normalizedFile) => {
          setUploadDebug(`Uploading ${normalizedFile.name} to ${workerUrl}/process/tattoo-direct`);
          const formData = new FormData();
          formData.append('image', normalizedFile);
          return fetch(`${workerUrl}/process/tattoo-direct`, { method: 'POST', body: formData });
        })
        .then(async (res) => {
          const rawText = await res.text();
          let data: { cutout_b64?: string; detail?: string } = {};
          try {
            data = rawText ? JSON.parse(rawText) as { cutout_b64?: string; detail?: string } : {};
          } catch {
            throw new Error(`Worker returned a non-JSON response (${res.status}): ${rawText.slice(0, 180) || 'empty body'}`);
          }

          if (!res.ok || !data.cutout_b64) throw new Error(data.detail ?? 'Upload failed');
          setTattooUrls((prev) => [...prev, `data:image/png;base64,${data.cutout_b64}`]);
          setUploadDebug(`Upload succeeded for ${file.name}.`);
        })
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          const detailedMessage = msg === 'Failed to fetch'
            ? `Failed to fetch from ${workerUrl}. The worker may be down, blocked by CORS, or returning a 5xx error.`
            : msg;
          setError(detailedMessage);
          setUploadDebug(`Upload failed for ${file.name}: ${detailedMessage}`);
        })
        .finally(() => {
          setProcessingCount((n) => n - 1);
        });
    });
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      addFiles(e.dataTransfer.files);
    },
    [addFiles],
  );

  const handleContinue = () => {
    saveTattooUrls(tattooUrls);
    router.push('/body');
  };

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
        <div className="w-full text-center text-xs text-[#555]">
          Build: {PAGE_BUILD_MARKER}
        </div>

        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">Upload Your Tattoo Design</h1>
          <p className="text-[#888]">Upload one or more tattoo images. Background will be removed automatically.</p>
        </div>

        {/* Drop zone — label+htmlFor is the most reliable iOS Safari pattern */}
        <div
          className={`relative w-full border-2 border-dashed rounded-2xl p-12 flex flex-col items-center gap-4 cursor-pointer transition-colors ${isDragging ? 'border-[#2291ff] bg-[#2291ff]/5' : 'border-[#333] hover:border-[#444]'}`}
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
        >
          <input
            id="tattoo-file-input"
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            onClick={() => {
              setUploadDebug('Photo picker opened.');
            }}
            onChange={(e) => {
              setUploadDebug(`onChange fired with ${e.target.files?.length ?? 0} file(s).`);
              addFiles(e.target.files);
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

        {/* Processing indicator */}
        {processingCount > 0 && (
          <div className="flex items-center gap-2 text-sm text-[#888]">
            <Loader2 size={14} className="animate-spin" />
            Removing background{processingCount > 1 ? ` (${processingCount} images)` : ''}...
          </div>
        )}

        {uploadDebug && (
          <div className="w-full p-4 bg-[#111] border border-[#333] rounded-xl text-[#b9d8ff] text-sm break-words">
            {uploadDebug}
          </div>
        )}

        {runtimeError && (
          <div className="w-full p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl text-yellow-200 text-sm break-words">
            Runtime error: {runtimeError}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="w-full p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* Preview grid */}
        {tattooUrls.length > 0 && (
          <div className="w-full">
            <p className="text-sm text-[#888] mb-3">{tattooUrls.length} design{tattooUrls.length > 1 ? 's' : ''} ready</p>
            <div className="grid grid-cols-4 gap-3">
              {tattooUrls.map((url, i) => (
                <div key={i} className="relative aspect-square bg-white rounded-xl overflow-hidden group">
                  <img src={url} alt={`Tattoo ${i + 1}`} className="w-full h-full object-contain p-2" />
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setTattooUrls((prev) => prev.filter((_, j) => j !== i)); }}
                    className="absolute top-1 right-1 w-6 h-6 bg-black/70 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
              {/* Add more */}
              <label className="relative aspect-square bg-[#111] rounded-xl border border-dashed border-[#333] flex flex-col items-center justify-center gap-1 hover:border-[#2291ff] transition-colors cursor-pointer overflow-hidden">
                <input
                  type="file"
                  accept="image/*"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  onClick={() => {
                    setUploadDebug('Photo picker opened from Add more.');
                  }}
                  onChange={(e) => {
                    setUploadDebug(`onChange fired with ${e.target.files?.length ?? 0} file(s).`);
                    addFiles(e.target.files);
                    e.target.value = '';
                  }}
                />
                <ImageIcon size={20} className="text-[#555]" />
                <span className="text-xs text-[#555]">Add more</span>
              </label>
            </div>
          </div>
        )}

        {/* CTA */}
        <button
          type="button"
          disabled={tattooUrls.length === 0 || processingCount > 0}
          onClick={handleContinue}
          className="flex items-center gap-2 px-8 py-3.5 bg-[#2291ff] rounded-full font-semibold text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#1a7ae0] transition-colors"
        >
          Continue
          <ChevronRight size={18} />
        </button>
      </main>
    </div>
  );
}
