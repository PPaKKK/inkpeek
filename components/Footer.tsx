'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const HIDE_ON_PREFIXES = ['/body', '/editor'];

export function Footer() {
  const pathname = usePathname();

  if (HIDE_ON_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return null;
  }

  return (
    <footer className="border-t border-[#0d5a8a] bg-[#053c5e]">
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-extrabold tracking-tight text-[#f0f0f0]">
            ink<span className="text-[#f19a3e]">PEEK</span>
          </span>
          <p className="text-xs text-[#3d7a9a]">Try before you ink.</p>
        </div>

        <nav aria-label="Footer" className="flex items-center gap-6 text-xs text-[#3d7a9a]">
          <Link href="/about" className="hover:text-[#f0f0f0] transition-colors">
            About
          </Link>
          <Link href="/privacy" className="hover:text-[#f0f0f0] transition-colors">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-[#f0f0f0] transition-colors">
            Terms
          </Link>
          <span>© {new Date().getFullYear()} inkPEEK</span>
        </nav>
      </div>
    </footer>
  );
}
