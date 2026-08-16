import { useEffect, useRef, useState } from "react";

interface Options {
  target: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
  reduceMotion?: boolean;
}

/**
 * Animates a number from 0 to `target` once the returned ref scrolls into view.
 * Returns [ref, displayString].
 */
export function useCountUp({ target, decimals = 0, suffix = "", duration = 1400, reduceMotion = false }: Options) {
  const ref = useRef<HTMLElement | null>(null);
  const [display, setDisplay] = useState((0).toFixed(decimals) + suffix);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reduceMotion) {
      setDisplay(target.toFixed(decimals) + suffix);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || started.current) return;
          started.current = true;
          const start = performance.now();
          function tick(now: number) {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = target * eased;
            setDisplay(val.toFixed(decimals) + suffix);
            if (p < 1) requestAnimationFrame(tick);
            else setDisplay(target.toFixed(decimals) + suffix);
          }
          requestAnimationFrame(tick);
          io.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, decimals, suffix, duration, reduceMotion]);

  return [ref, display] as const;
}
