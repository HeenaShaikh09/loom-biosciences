import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function IntroCurtain() {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setMounted(false);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const spans = el.querySelectorAll("span");
    gsap.to(spans, {
      scaleY: 0,
      duration: 0.9,
      ease: "power4.inOut",
      stagger: 0.06,
      delay: 0.1,
      onComplete: () => setMounted(false),
    });
  }, [reduceMotion]);

  if (!mounted) return null;

  return (
    <div className="intro-curtain" ref={ref} aria-hidden="true">
      {Array.from({ length: 6 }).map((_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}
