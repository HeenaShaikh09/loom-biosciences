import { ReactNode, useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface Props {
  children: ReactNode;
  className?: string;
  /** Max tilt in degrees. */
  max?: number;
  /** Extra px lift toward the viewer while the pointer is over the card. */
  lift?: number;
  /** Fires true on pointer enter, false on pointer leave — lets a parent
   *  drive hover-triggered behavior (e.g. a card flip) off the same signal. */
  onHoverChange?: (hovering: boolean) => void;
}

/**
 * Wraps a card so it tilts to follow the pointer — reacts purely to hover
 * position, not to a click. Any onClick/flip/accordion behavior on the
 * children keeps working untouched; this only adds the 3D lean on top.
 */
export default function TiltCard({ children, className = "", max = 7, lift = 10, onHoverChange }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const hover = useMotionValue(0);

  const springCfg = { stiffness: 220, damping: 22, mass: 0.6 };
  const rotateX = useSpring(useTransform(my, [0, 1], [max, -max]), springCfg);
  const rotateY = useSpring(useTransform(mx, [0, 1], [-max, max]), springCfg);
  const translateZ = useSpring(useTransform(hover, [0, 1], [0, lift]), springCfg);
  const glowX = useTransform(mx, [0, 1], ["0%", "100%"]);
  const glowY = useTransform(my, [0, 1], ["0%", "100%"]);
  const glowBackground = useMotionTemplate`radial-gradient(220px circle at ${glowX} ${glowY}, rgba(232,101,79,0.22), transparent 70%)`;

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  }
  function handleEnter() {
    onHoverChange?.(true);
    if (reduceMotion) return;
    hover.set(1);
  }
  function handleLeave() {
    onHoverChange?.(false);
    if (reduceMotion) return;
    hover.set(0);
    mx.set(0.5);
    my.set(0.5);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      className={`relative ${className}`}
      style={
        reduceMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              translateZ,
              transformPerspective: 900,
              transformStyle: "preserve-3d",
            }
      }
    >
      {children}
      {!reduceMotion && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0"
          style={{ opacity: hover, background: glowBackground }}
        />
      )}
    </motion.div>
  );
}
