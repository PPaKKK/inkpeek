'use client';

import { Children, isValidElement, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

/**
 * Scroll-reveal wrapper (fade + slide-up when the element scrolls into view).
 *
 * SEO / no-JS safe by design: the server-rendered HTML contains no hiding
 * class — content is fully visible to crawlers and users without JS. Only
 * after mount do we hide elements that are still below the viewport and
 * animate them in via IntersectionObserver (event-driven; no scroll listener).
 * Users with `prefers-reduced-motion` get no animation at all.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  /** Transition delay in ms — use for staggering cards (e.g. index * 80). */
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'idle' | 'hidden' | 'shown'>('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Already (nearly) in view on load → leave it visible, no animation.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    setState('hidden');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState('shown');
          io.disconnect();
        }
      },
      // Fire slightly before the element's top edge reaches the viewport bottom.
      { rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        className,
        state === 'hidden' && 'reveal-hidden',
        state === 'shown' && 'reveal-shown',
      )}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

/**
 * Wraps each direct child in its own <Reveal>, so a list of sections or cards
 * animates in one by one as the user scrolls — without editing every child.
 * `stagger` adds delay per child (cycled every 4 to keep waits short).
 */
export function RevealGroup({
  children,
  className,
  childClassName,
  stagger = 0,
}: {
  children: React.ReactNode;
  className?: string;
  /** Applied to each wrapper — use "grid" to stretch cards to equal height. */
  childClassName?: string;
  stagger?: number;
}) {
  let i = 0;
  return (
    <div className={className}>
      {Children.map(children, (child) => {
        if (!isValidElement(child)) return child;
        const delay = stagger ? (i++ % 4) * stagger : 0;
        return (
          <Reveal delay={delay} className={childClassName}>
            {child}
          </Reveal>
        );
      })}
    </div>
  );
}
