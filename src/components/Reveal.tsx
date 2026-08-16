import { motion, useAnimation, useInView } from "framer-motion";
import { ReactNode, useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "p" | "li";
  /** After the one-time entrance finishes, keep the element gently bobbing forever. */
  float?: boolean;
  /** Float amplitude in px. Varying this across siblings keeps a grid from moving in unison. */
  floatAmount?: number;
  /** Float cycle length in seconds. */
  floatDuration?: number;
}

const EASE = [0.22, 0.61, 0.36, 1] as const;

/**
 * Fades, lifts, and gently focuses an element into place the first time it
 * scrolls into view — then, if `float` is set, hands off into a slow,
 * infinite idle bob so the page keeps feeling alive rather than settling
 * into a static screenshot after the first pass.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  y = 24,
  as = "div",
  float = false,
  floatAmount = 8,
  floatDuration = 4.5,
}: Props) {
  const Component = motion[as];
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const controls = useAnimation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!inView) return;

    if (reduceMotion) {
      controls.set({ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" });
      return;
    }

    let cancelled = false;
    controls
      .start({
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        transition: { duration: 0.9, ease: EASE, delay },
      })
      .then(() => {
        if (cancelled || !float) return;
        controls.start({
          x: [0, -floatAmount, floatAmount, 0],
          transition: { duration: floatDuration, ease: "easeInOut", repeat: Infinity, repeatType: "loop" },
        });
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduceMotion]);

  return (
    <Component
      ref={ref}
      className={className}
      initial={{ opacity: 0, y, scale: 0.97, filter: "blur(4px)" }}
      animate={controls}
    >
      {children}
    </Component>
  );
}
