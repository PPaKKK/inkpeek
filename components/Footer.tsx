'use client';

import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import { usePathname } from 'next/navigation';

const HIDE_ON_PREFIXES = ['/body', '/editor'];

export function Footer() {
  const pathname = usePathname();

  if (HIDE_ON_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return null;
  }

  // Pages that use the dark plus-pattern theme; match the footer to them.
  const DARK_PAGES = ['/', '/contact', '/terms', '/privacy', '/about', '/upload'];
  const isDark =
    DARK_PAGES.includes(pathname) ||
    pathname.startsWith('/tattoo-styles') ||
    pathname.startsWith('/guides') ||
    pathname.startsWith('/preview');
  const footerClass = isDark
    ? 'hero-plus-dark'
    : 'border-t border-[#e5e5e5] bg-white';
  const logoText = isDark ? 'text-[#fafafa]' : 'text-[#1a1a1a]';
  const mutedText = isDark ? 'text-[#a1a1aa]' : 'text-[#71717a]';
  const linkHover = isDark ? 'hover:text-[#fafafa]' : 'hover:text-[#1a1a1a]';

  return (
    <footer className={footerClass}>
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className={`text-sm font-extrabold tracking-tight ${logoText}`}>
            <LogoMark />ink<span className="text-[#f19a3e]">PEEK</span>
          </span>
          <p className={`text-xs ${mutedText}`}>Try before you ink.</p>
        </div>

        <nav aria-label="Footer" className={`flex flex-wrap items-center gap-x-6 gap-y-2 text-xs ${mutedText}`}>
          <Link href="/preview" className={`${linkHover} transition-colors`}>
            Preview
          </Link>
          <Link href="/about" className={`${linkHover} transition-colors`}>
            About
          </Link>
          <Link href="/tattoo-styles" className={`${linkHover} transition-colors`}>
            Styles
          </Link>
          <Link href="/guides" className={`${linkHover} transition-colors`}>
            Guides
          </Link>
          <Link href="/privacy" className={`${linkHover} transition-colors`}>
            Privacy
          </Link>
          <Link href="/terms" className={`${linkHover} transition-colors`}>
            Terms
          </Link>
          <Link href="/contact" className={`${linkHover} transition-colors`}>
            Contact
          </Link>
          <span>© {new Date().getFullYear()} inkPEEK</span>
        </nav>
      </div>
    </footer>
  );
}
