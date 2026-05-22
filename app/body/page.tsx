'use client';

import { useCallback, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, ChevronRight, ChevronLeft } from 'lucide-react';
import { ProcessingPopupAd } from '@/components/ads/ProcessingPopupAd';
import { Header } from '@/components/Header';
import { useEditorStore } from '@/store/editorStore';
import { loadTattooUrls } from '@/lib/session';
import { getWorkerUrl } from '@/lib/workerUrl';
import { normalizeImageFile } from '@/lib/imageUpload';

export default function BodyUploadPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [bodyUrl, setBodyUrl] = useState<string | null>(null);
  const [bodyFile, setBodyFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setBodyData = useEditorStore((s) => s.setBodyData);
  const addLayer = useEditorStore((s) => s.addLayer);

  const handleFile = useCallback(async (file: File) => {
    if (file.type && !file.type.startsWith('image/')) return;

    try {
      setError(null);
      const normalizedFile = await normalizeImageFile(file);
      setBodyFile(normalizedFile);
      const reader = new FileReader();
      reader.onload = (e) => { setBodyUrl(e.target?.result as string); };
      reader.readAsDataURL(normalizedFile);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const handleGenerate = async () => {
    if (!bodyFile || !bodyUrl) return;
    setIsProcessing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('image', bodyFile);

      const workerUrl = getWorkerUrl();
      const res = await fetch(`${workerUrl}/process/body-direct`, { method: 'POST', body: formData });
      if (!res.ok) {
        const body = await res.json().catch(() => null) as { detail?: string } | null;
        throw new Error(body?.detail ?? `Processing failed (${res.status})`);
      }

      const raw = await res.json() as { depth_map_b64: string; skin_mask_b64: string; width: number; height: number };
      const data = {
        depth_map: `data:image/png;base64,${raw.depth_map_b64}`,
        skin_mask: `data:image/png;base64,${raw.skin_mask_b64}`,
        width: raw.width,
        height: raw.height,
      };

      setBodyData(bodyUrl, data.depth_map, data.skin_mask, data.width, data.height);

      // Pre-load tattoos into layers from session
      const tattooUrls = loadTattooUrls();
      tattooUrls.forEach((url) => addLayer(url));

      router.push('/editor');
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg === 'Failed to fetch' ? 'Failed to fetch — is the worker running?' : msg);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header step={2} />

      {/* Main */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16 gap-10 max-w-2xl mx-auto w-full">
        <div className="text-center flex flex-col gap-3">
          <h1 className="text-4xl text-[#f0f0f0]">Upload a Body Photo</h1>
          <p className="text-[#7ab0c8] text-xs leading-relaxed">
            Take a clear photo of the area where you want the tattoo.
          </p>
        </div>

        {bodyUrl ? (
          <div className="relative w-full max-w-sm mx-auto">
            <img src={bodyUrl} alt="Body" className="w-full rounded-2xl object-cover max-h-96 border border-[#0d5a8a]" />
            <button
              type="button"
              onClick={() => { setBodyUrl(null); setBodyFile(null); }}
              className="absolute top-3 right-3 px-3 py-1.5 bg-black/60 text-white text-xs font-bold rounded-lg hover:bg-black/80 transition-colors"
            >
              Change
            </button>
          </div>
        ) : (
          <label
            htmlFor="body-file-input"
            className={`w-full border border-dashed rounded-2xl p-14 flex flex-col items-center gap-5 cursor-pointer transition-colors bg-[#064571] ${isDragging ? 'border-[#f19a3e] bg-[#f19a3e]/5' : 'border-[#0d5a8a] hover:border-[#5a9fc0]'}`}
            onDrop={handleDrop}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
          >
            <div className="w-12 h-12 rounded-xl bg-[#053c5e] border border-[#0d5a8a] flex items-center justify-center">
              <Upload size={20} className="text-[#f19a3e]" />
            </div>
            <div className="text-center flex flex-col gap-1">
              <p className="text-sm font-bold text-[#f0f0f0]">Drop body photo here</p>
              <p className="text-xs text-[#3d7a9a]">or click to browse · PNG, JPG, WEBP</p>
            </div>
          </label>
        )}
        <input
          id="body-file-input"
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); e.target.value = ''; }}
        />

        {error && (
          <div className="w-full p-4 bg-red-900/20 border border-red-700/30 rounded-xl text-red-400 text-xs">
            {error}
          </div>
        )}

        <div className="flex gap-3 w-full max-w-sm">
          <button
            type="button"
            onClick={() => router.push('/upload')}
            className="flex items-center gap-2 px-6 py-3 border border-[#0d5a8a] bg-transparent rounded-xl text-xs font-bold text-[#7ab0c8] hover:border-[#5a9fc0] hover:text-[#f0f0f0] transition-colors"
          >
            <ChevronLeft size={14} />
            Back
          </button>
          <button
            type="button"
            disabled={!bodyUrl || isProcessing}
            onClick={handleGenerate}
            className="flex-1 flex items-center justify-center gap-2 px-8 py-3 bg-[#f19a3e] rounded-xl text-xs font-bold text-[#053c5e] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#e8882a] transition-colors"
          >
            Generate Preview
            <ChevronRight size={14} />
          </button>
        </div>
      </main>

      {isProcessing && <ProcessingPopupAd message="Analyzing your photo — this takes a few seconds..." />}
    </div>
  );
}
