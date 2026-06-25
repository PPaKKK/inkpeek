'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, ChevronRight, ChevronLeft } from 'lucide-react';
import { ProcessingOverlay } from '@/components/ProcessingOverlay';
import { Header } from '@/components/Header';
import { useEditorStore } from '@/store/editorStore';
import { loadTattooUrls } from '@/lib/session';
import { normalizeImageFile, toUploadJpeg } from '@/lib/imageUpload';
import { createSkinMask, preloadSkinMask } from '@/lib/skinMask';

async function getImageDimensions(file: Blob): Promise<{ width: number; height: number }> {
  const bitmap = await createImageBitmap(file);
  const { width, height } = bitmap;
  bitmap.close();
  return { width, height };
}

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

  // Warm up the skin-mask model so the first generate is fast.
  useEffect(() => {
    preloadSkinMask();
  }, []);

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
      // Depth runs serverless (Vercel Function → Replicate); the skin mask and
      // image dimensions are computed in the browser. No self-run worker.
      // The image is compressed before upload to stay under Vercel's request
      // size limit (4.5 MB).
      const formData = new FormData();
      formData.append('image', await toUploadJpeg(bodyFile));

      const [depthRes, skinMask, dims] = await Promise.all([
        fetch('/api/depth', { method: 'POST', body: formData }),
        createSkinMask(bodyFile),
        getImageDimensions(bodyFile),
      ]);
      if (!depthRes.ok) {
        const body = await depthRes.json().catch(() => null) as { error?: string } | null;
        throw new Error(body?.error ?? `Depth estimation failed (${depthRes.status})`);
      }

      const raw = await depthRes.json() as { depth_b64: string };
      const depthMap = `data:image/png;base64,${raw.depth_b64}`;

      setBodyData(bodyUrl, depthMap, skinMask, dims.width, dims.height);

      // Pre-load tattoos into layers from session
      const tattooUrls = loadTattooUrls();
      tattooUrls.forEach((url) => addLayer(url));

      router.push('/editor');
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg === 'Failed to fetch' ? 'Network error — please check your connection and try again.' : msg);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="hero-plus-dark min-h-screen flex flex-col">
      <Header step={2} dark />

      {/* Main */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16 gap-10 max-w-2xl mx-auto w-full">
        <div className="text-center flex flex-col gap-3">
          <h1 className="text-4xl text-[#fafafa]">Upload a Body Photo</h1>
          <p className="text-[#a1a1aa] text-xs leading-relaxed">
            Take a clear photo of the area where you want the tattoo.
          </p>
        </div>

        {bodyUrl ? (
          <div className="relative w-full max-w-sm mx-auto">
            <img src={bodyUrl} alt="Body" className="w-full rounded-2xl object-cover max-h-96 border border-white/10" />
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
            className={`w-full border border-dashed rounded-2xl p-14 flex flex-col items-center gap-5 cursor-pointer transition-colors bg-[#232329] ${isDragging ? 'border-[#f19a3e] bg-[#f19a3e]/5' : 'border-white/15 hover:border-white/30'}`}
            onDrop={handleDrop}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
          >
            <div className="w-12 h-12 rounded-xl bg-[#2b2b32] border border-white/10 flex items-center justify-center">
              <Upload size={20} className="text-[#f19a3e]" />
            </div>
            <div className="text-center flex flex-col gap-1">
              <p className="text-sm font-bold text-[#fafafa]">Drop body photo here</p>
              <p className="text-xs text-[#a1a1aa]">or click to browse · PNG, JPG, WEBP</p>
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
            className="flex items-center gap-2 px-6 py-3 border border-white/10 bg-transparent rounded-xl text-xs font-bold text-[#a1a1aa] hover:border-[#a1a1aa] hover:text-[#fafafa] transition-colors"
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

      {/* Helpful content — tips for a good body photo */}
      <section className="w-full max-w-2xl mx-auto px-6 pb-16">
        <div className="border-t border-white/10 pt-10">
          <h2 className="text-lg font-bold text-[#fafafa] mb-3">
            Tips for a good body photo
          </h2>
          <p className="text-sm text-[#a1a1aa] leading-relaxed mb-4">
            inkPEEK reads the depth and shape of your photo to wrap the design
            onto your skin, so the clearer the shot, the more natural the preview:
          </p>
          <ul className="flex flex-col gap-2.5 text-sm text-[#a1a1aa] leading-relaxed list-none">
            <li className="pl-4 border-l border-white/10">
              Shoot in bright, even light and avoid harsh shadows or strong
              backlight.
            </li>
            <li className="pl-4 border-l border-white/10">
              Face the camera straight at the spot so inkPEEK reads your skin&apos;s
              shape accurately.
            </li>
            <li className="pl-4 border-l border-white/10">
              Fill the frame with the area you want the tattoo, and keep the shot
              sharp and in focus.
            </li>
            <li className="pl-4 border-l border-white/10">
              A plain background and bare skin — no clothing or accessories over
              the spot — give the most natural blend.
            </li>
            <li className="pl-4 border-l border-white/10">
              Your photo&apos;s skin shape is analyzed in your browser; depth is processed by our AI service and isn&apos;t stored — see our Privacy Policy.
            </li>
          </ul>
        </div>
      </section>

      {isProcessing && <ProcessingOverlay message="Analyzing your photo — this can take up to ~30 seconds on the first try. Please hold on." />}
    </div>
  );
}
