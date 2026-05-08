'use client';

import { useCallback, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, ChevronRight, ChevronLeft } from 'lucide-react';
import { ProcessingPopupAd } from '@/components/ads/ProcessingPopupAd';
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
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-[#222]">
        <span className="text-xl font-bold tracking-tight">ink<span className="text-[#2291ff]">PEEK</span></span>
        <div className="flex items-center gap-2 text-sm text-[#888]">
          <span>1</span>
          <span>Upload Tattoo</span>
          <ChevronRight size={14} className="text-[#444]" />
          <span className="text-[#f5f5f5]">2</span>
          <span className="text-[#f5f5f5]">Upload Body Photo</span>
          <ChevronRight size={14} className="text-[#444]" />
          <span>3</span>
          <span>Preview</span>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 gap-8 max-w-2xl mx-auto w-full">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">Upload Your Body Photo</h1>
          <p className="text-[#888]">Take a clear photo of the area where you want the tattoo.</p>
        </div>

        {bodyUrl ? (
          <div className="relative w-full max-w-sm mx-auto">
            <img src={bodyUrl} alt="Body" className="w-full rounded-2xl object-cover max-h-96" />
            <button
              type="button"
              onClick={() => { setBodyUrl(null); setBodyFile(null); }}
              className="absolute top-3 right-3 px-3 py-1.5 bg-black/70 text-sm rounded-full hover:bg-black/90 transition-colors"
            >
              Change
            </button>
          </div>
        ) : (
          <label
            htmlFor="body-file-input"
            className={`w-full border-2 border-dashed rounded-2xl p-12 flex flex-col items-center gap-4 cursor-pointer transition-colors ${isDragging ? 'border-[#2291ff] bg-[#2291ff]/5' : 'border-[#333] hover:border-[#444]'}`}
            onDrop={handleDrop}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
          >
            <div className="w-14 h-14 rounded-full bg-[#1a1a1a] flex items-center justify-center">
              <Upload size={24} className="text-[#2291ff]" />
            </div>
            <div className="text-center">
              <p className="font-medium">Drop body photo here</p>
              <p className="text-sm text-[#888] mt-1">or click to browse · PNG, JPG, WEBP</p>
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
          <div className="w-full p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        <div className="flex gap-3 w-full max-w-sm">
          <button
            type="button"
            onClick={() => router.push('/')}
            className="flex items-center gap-2 px-6 py-3.5 border border-[#333] rounded-full font-medium hover:border-[#555] transition-colors"
          >
            <ChevronLeft size={18} />
            Back
          </button>
          <button
            type="button"
            disabled={!bodyUrl || isProcessing}
            onClick={handleGenerate}
            className="flex-1 flex items-center justify-center gap-2 px-8 py-3.5 bg-[#2291ff] rounded-full font-semibold text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#1a7ae0] transition-colors"
          >
            Generate Preview
            <ChevronRight size={18} />
          </button>
        </div>
      </main>

      {isProcessing && <ProcessingPopupAd message="Analyzing your photo — this takes a few seconds..." />}
    </div>
  );
}
