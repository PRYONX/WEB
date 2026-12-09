import { ReactNode, useEffect, useRef } from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: 'up' | 'fade' | 'scale';
}

/**
 * Standard section entrance: fade + 16px rise, disabled for reduced-motion users.
 *
 * The animation is CSS-driven (see `[data-reveal]` in index.css) instead of
 * Framer Motion's `whileInView`, so the prerendered HTML and the hydrated
 * markup are identical. Without JavaScript the content stays visible; the
 * `.js` class (set in index.html before paint) arms the animation.
 */
export function Reveal({ children, delay = 0, className = '', variant = 'up' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reveal = () => el.setAttribute('data-revealed', 'true');

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      reveal();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal();
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -60px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal=""
      data-reveal-variant={variant}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
      className={className}
    >
      {children}
    </div>
  );
}
