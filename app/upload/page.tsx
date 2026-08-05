'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, X, ChevronRight, ChevronLeft, ImageIcon } from 'lucide-react';
import { ProcessingOverlay } from '@/components/ProcessingOverlay';
import { Header } from '@/components/Header';
import { Reveal } from '@/components/Reveal';
import { saveTattooUrls } from '@/lib/session';
import { removeBackground, preloadBgRemoval } from '@/lib/bgRemoval';
import { normalizeImageFile } from '@/lib/imageUpload';

type SelectedItem = { file: File; previewUrl: string };
type Phase = 'select' | 'review';

// SSR text content below the tool — how it works + tool FAQ. Keeping the
// answers in plain strings lets the FAQPage JSON-LD reuse them 1:1.
const HOW_IT_WORKS = [
  {
    step: '1',
    title: 'Upload your tattoo design',
    body: 'Drop in one or more design images (PNG, JPG, WEBP). The background is removed automatically in your browser, leaving a clean cutout ready to place.',
  },
  {
    step: '2',
    title: 'Add a photo of your body',
    body: 'Take or upload a photo of the spot you’re considering — forearm, shoulder, back, thigh, anywhere. Clear focus and even lighting give the most realistic result.',
  },
  {
    step: '3',
    title: 'Place, resize, and judge',
    body: 'Position the design in the editor. inkPEEK reads the depth of your photo and wraps the design to your skin’s curve and lighting — so you can judge size, angle, and placement as if it were real ink.',
  },
];

const TOOL_FAQ = [
  {
    q: 'Do I need a transparent PNG of my design?',
    a: 'No. Upload any image — a photo of a flash sheet, a sketch, a screenshot — and the background is removed automatically. High-contrast line work on a plain background cuts out best.',
  },
  {
    q: 'Can I preview more than one design at once?',
    a: 'Yes. Add several designs and arrange them together in the editor — useful for sketching a sleeve or comparing two candidates side by side.',
  },
  {
    q: 'How accurate is the size in the preview?',
    a: 'The design is scaled relative to your body in the photo, so proportions are true to the frame. For a real-world check, measure the area and compare it against the design’s width in the preview.',
  },
  {
    q: 'Are my images uploaded or stored anywhere?',
    a: 'Design background removal runs entirely in your browser. Body photos are processed in memory for a single request and never written to storage — nothing is kept after your session ends.',
  },
  {
    q: 'Does it work on a phone?',
    a: 'Yes — inkPEEK runs in the browser with nothing to install. On a phone you can take the photo and preview in one sitting.',
  },
];

const TOOL_FAQ_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: TOOL_FAQ.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

export default function TattooUploadPage() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>('select');
  const [selected, setSelected] = useState<SelectedItem[]>([]);
  const [cutouts, setCutouts] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Warm up the background-removal model (download + GPU init) as soon as the
  // user lands here, so the first real run is fast.
  useEffect(() => {
    preloadBgRemoval();
  }, []);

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

    try {
      // Background removal runs entirely in the browser (RMBG-1.4 via WebGPU,
      // WASM fallback). The shared model session processes one image at a time.
      const results: string[] = [];
      for (const { file } of selected) {
        results.push(await removeBackground(file));
      }

      setCutouts(results);
      setPhase('review');
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(`Background removal failed: ${msg}`);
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
    <div className="hero-plus-dark min-h-screen flex flex-col">
      <Header step={1} dark />

      {/* Main */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16 gap-10 max-w-2xl mx-auto w-full">
        <div className="text-center flex flex-col gap-3">
          {isReview ? (
            <>
              <h1 className="text-4xl text-[#fafafa]">Confirm Your Cutouts</h1>
              <p className="text-[#a1a1aa] text-xs leading-relaxed">
                Backgrounds removed. Looks good? Continue to upload your body photo.
              </p>
            </>
          ) : (
            <>
              <h1 className="text-4xl text-[#fafafa]">Upload Your Tattoo</h1>
              <p className="text-[#a1a1aa] text-xs leading-relaxed">
                Pick the designs you want, confirm the previews, then press Continue.
              </p>
            </>
          )}
        </div>

        {/* Drop zone — only in select phase */}
        {!isReview && (
          <div
            className={`relative w-full border border-dashed rounded-2xl p-14 flex flex-col items-center gap-5 cursor-pointer transition-colors bg-[#232329] ${isDragging ? 'border-[#f19a3e] bg-[#f19a3e]/5' : 'border-white/15 hover:border-white/30'}`}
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
            <div className="w-12 h-12 rounded-xl bg-[#2b2b32] border border-white/10 flex items-center justify-center">
              <Upload size={20} className="text-[#f19a3e]" />
            </div>
            <div className="text-center flex flex-col gap-1">
              <p className="text-sm font-bold text-[#fafafa]">Drop tattoo images here</p>
              <p className="text-xs text-[#a1a1aa]">or click to browse · PNG, JPG, WEBP</p>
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
            <p className="text-xs text-[#a1a1aa] uppercase tracking-widest">
              {isReview
                ? `${cutouts.length} cutout${cutouts.length > 1 ? 's' : ''} ready`
                : `${selected.length} design${selected.length > 1 ? 's' : ''} selected`}
            </p>
            <div className="grid grid-cols-4 gap-3">
              {(isReview ? cutouts : selected.map((s) => s.previewUrl)).map((url, i) => (
                <div
                  key={i}
                  className={`relative aspect-square rounded-xl overflow-hidden group border border-white/10 ${isReview ? 'bg-checkerboard' : 'bg-white'}`}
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
                <label className="relative aspect-square bg-[#232329] rounded-xl border border-dashed border-white/15 flex flex-col items-center justify-center gap-1.5 hover:border-[#f19a3e] transition-colors cursor-pointer overflow-hidden">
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
                  <ImageIcon size={18} className="text-[#a1a1aa]" />
                  <span className="text-xs text-[#a1a1aa]">Add more</span>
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
              className="flex items-center gap-2 px-6 py-3 border border-white/10 bg-transparent rounded-xl text-xs font-bold text-[#a1a1aa] hover:border-[#d4d4d4] hover:text-[#fafafa] transition-colors"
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

      {/* SSR content — how the tool works */}
      <section className="w-full max-w-2xl mx-auto px-6 pb-4">
        <Reveal className="border-t border-white/10 pt-10">
          <h2 className="text-lg font-bold text-[#fafafa] mb-3">
            How the tattoo preview works
          </h2>
          <p className="text-sm text-[#a1a1aa] leading-relaxed mb-5">
            Three steps from a design file to seeing it on your own skin — no
            account, no payment, nothing installed.
          </p>
          <ol className="flex flex-col gap-4 list-none">
            {HOW_IT_WORKS.map(({ step, title, body }) => (
              <li key={step} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f19a3e]/15 text-sm font-bold text-[#f19a3e]">
                  {step}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#fafafa] mb-1">{title}</h3>
                  <p className="text-sm text-[#a1a1aa] leading-relaxed">{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="text-sm text-[#a1a1aa] leading-relaxed mt-5">
            Not sure where on your body to put it? See the placement-specific
            guides for the{' '}
            <a href="/preview/forearm" className="text-[#f19a3e] hover:underline">forearm</a>,{' '}
            <a href="/preview/shoulder" className="text-[#f19a3e] hover:underline">shoulder</a>,{' '}
            <a href="/preview/back" className="text-[#f19a3e] hover:underline">back</a>, and{' '}
            <a href="/preview/thigh" className="text-[#f19a3e] hover:underline">thigh</a> —
            each with photo tips for an accurate preview.
          </p>
        </Reveal>
      </section>

      {/* Helpful content — tips for uploading a tattoo design */}
      <section className="w-full max-w-2xl mx-auto px-6 pb-4">
        <Reveal className="border-t border-white/10 pt-10">
          <h2 className="text-lg font-bold text-[#fafafa] mb-3">
            Tips for a clean cutout
          </h2>
          <p className="text-sm text-[#a1a1aa] leading-relaxed mb-4">
            inkPEEK removes the background from your design automatically so only
            the line work remains. A few things help it come out crisp:
          </p>
          <ul className="flex flex-col gap-2.5 text-sm text-[#a1a1aa] leading-relaxed list-none">
            <li className="pl-4 border-l border-white/10">
              Upload the design on a plain or transparent background — busy photos
              behind the art are harder to separate cleanly.
            </li>
            <li className="pl-4 border-l border-white/10">
              High-contrast line work cuts out best. Very faint or low-resolution
              scans can lose fine detail.
            </li>
            <li className="pl-4 border-l border-white/10">
              PNG, JPG, and WEBP all work. You can add several designs at once and
              arrange them together in the editor.
            </li>
            <li className="pl-4 border-l border-white/10">
              Your design is sent securely for background removal and isn&apos;t stored — see our Privacy Policy for details.
            </li>
          </ul>
        </Reveal>
      </section>

      {/* SSR content — tool FAQ */}
      <section className="w-full max-w-2xl mx-auto px-6 pb-16">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(TOOL_FAQ_JSONLD) }}
        />
        <Reveal className="border-t border-white/10 pt-10">
          <h2 className="text-lg font-bold text-[#fafafa] mb-5">
            Tool FAQ
          </h2>
          <div className="flex flex-col gap-4">
            {TOOL_FAQ.map(({ q, a }) => (
              <div key={q} className="rounded-xl border border-white/10 bg-[#232329] p-5">
                <h3 className="text-sm font-bold text-[#fafafa] mb-1.5">{q}</h3>
                <p className="text-sm text-[#a1a1aa] leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {isProcessing && (
        <ProcessingOverlay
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
