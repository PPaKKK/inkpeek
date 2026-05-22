import Link from 'next/link';
import { Grid2x2 } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-5 border-b border-[#0d5a8a] bg-[#053c5e]">
        <span className="text-lg font-extrabold tracking-tight text-[#f0f0f0]">
          ink<span className="text-[#f19a3e]">PEEK</span>
        </span>
        <Link
          href="/upload"
          className="text-xs text-[#7ab0c8] hover:text-[#f0f0f0] transition-colors"
        >
          Start →
        </Link>
      </header>

      <main className="flex-1 flex flex-col">
        {/* Hero */}
        <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24 relative overflow-hidden">

          {/* Floating card — left (body) */}
          <div className="absolute left-[6%] top-1/2 -translate-y-1/2 -rotate-6 hidden lg:block pointer-events-none select-none">
            <div className="w-44 h-[215px] bg-[#064571] rounded-2xl shadow-lg overflow-hidden border border-[#0d5a8a]">
              <img
                src="/body.png"
                alt="Body example"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Floating card — right (tattoo) */}
          <div className="absolute right-[6%] top-1/2 -translate-y-1/2 rotate-6 hidden lg:block pointer-events-none select-none">
            <div className="w-44 h-[254px] bg-[#064571] rounded-2xl shadow-lg overflow-hidden border border-[#0d5a8a]">
              <img
                src="/tatoo.avif"
                alt="Tattoo example"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="max-w-2xl w-full flex flex-col items-center gap-6 relative z-10">
            <h1 className="flex items-center justify-center gap-3 text-5xl sm:text-6xl text-[#f0f0f0] leading-tight">
              <Grid2x2
                size={48}
                strokeWidth={2.5}
                className="text-[#f19a3e] shrink-0"
              />
              tattoo preview
            </h1>

            <p className="text-sm text-[#7ab0c8] leading-relaxed max-w-sm text-center">
              See exactly how your tattoo looks on your skin before committing.
              Upload, place, and preview — in seconds. No sign-up required.
            </p>

            <Link
              href="/upload"
              className="mt-2 inline-flex items-center gap-2 px-6 py-3 bg-[#f19a3e] text-[#053c5e] text-sm font-bold rounded-xl hover:bg-[#e8882a] transition-colors"
            >
              + Start
            </Link>

            {/* Demo video — landscape box with background image, vertical video centered */}
            <div className="relative mt-4 rounded-2xl overflow-hidden border-4 border-[#0d5a8a] w-full max-w-[600px] h-64 lg:h-[500px]">
              <img
                src="/hero-bg.jpeg"
                alt=""
                aria-hidden
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="relative h-full aspect-[1178/1612] mx-auto rounded-2xl overflow-hidden shadow-lg">
                <video
                  src="/demo.mp4"
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="border-t border-[#0d5a8a] px-6 py-20">
          <div className="max-w-4xl mx-auto">
            <p className="text-xs text-[#3d7a9a] uppercase tracking-[0.2em] mb-16 text-center">
              How it works
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-8">
              {[
                {
                  n: '01',
                  title: 'Upload your tattoo',
                  desc: 'Drop any design — PNG, JPG, or WEBP. Background is removed automatically.',
                },
                {
                  n: '02',
                  title: 'Add a body photo',
                  desc: 'Take a clear photo of the area where you want the tattoo placed.',
                },
                {
                  n: '03',
                  title: 'Preview it live',
                  desc: 'Move, scale, and rotate until it looks exactly right. Download anytime.',
                },
              ].map(({ n, title, desc }) => (
                <div key={n} className="flex flex-col gap-4">
                  <span className="text-5xl font-extrabold text-[#0a4a72] leading-none select-none">
                    {n}
                  </span>
                  <div className="flex flex-col gap-2">
                    <p className="text-sm font-bold text-[#f0f0f0]">{title}</p>
                    <p className="text-xs text-[#7ab0c8] leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="border-t border-[#0d5a8a] px-6 py-20 text-center">
          <div className="max-w-md mx-auto flex flex-col items-center gap-6">
            <p className="text-2xl font-extrabold text-[#f0f0f0]">
              Ready to see it on your skin?
            </p>
            <Link
              href="/upload"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#f19a3e] text-[#053c5e] text-sm font-bold rounded-xl hover:bg-[#e8882a] transition-colors"
            >
              + Start
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
