import { useEffect, useRef } from 'react';

interface PointerTiltOptions {
  /** Maximum rotation in degrees at the edges. */
  max?: number;
}

/**
 * Pointer-driven 3D tilt for linked grid cards.
 *
 * Writes CSS custom properties instead of React state so pointer movement does
 * not re-render the tree. Disabled for touch/coarse pointers, reduced-motion
 * users, form cards and very large cards, which all keep their flat state.
 */
export function usePointerTilt<T extends HTMLElement>({ max = 5 }: PointerTiltOptions = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    let frame = 0;
    let rect: DOMRect | null = null;
    let active = false;

    const reset = () => {
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
      el.style.setProperty('--glare-x', '50%');
      el.style.setProperty('--glare-y', '50%');
    };

    const canTilt = () => !motionQuery.matches && pointerQuery.matches;

    const onEnter = () => {
      active = false;
      if (!canTilt()) return;

      const box = el.getBoundingClientRect();

      // Only linked/clickable cards react — form cards stay still.
      if (!el.querySelector('a')) return;
      // Very wide or very tall cards read better flat.
      if (box.width > 520 || box.height > 480) return;

      rect = box;
      active = true;
    };

    const onMove = (event: PointerEvent) => {
      if (!active) return;
      if (!rect) rect = el.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        el.style.setProperty('--tilt-x', `${((0.5 - y) * 2 * max).toFixed(2)}deg`);
        el.style.setProperty('--tilt-y', `${((x - 0.5) * 2 * max).toFixed(2)}deg`);
        el.style.setProperty('--glare-x', `${(x * 100).toFixed(1)}%`);
        el.style.setProperty('--glare-y', `${(y * 100).toFixed(1)}%`);
      });
    };

    const onLeave = () => {
      active = false;
      rect = null;
      reset();
    };

    const onScroll = () => {
      rect = null;
    };

    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('pointercancel', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    reset();

    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('pointercancel', onLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, [max]);

  return ref;
}
