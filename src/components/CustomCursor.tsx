import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

const INTERACTIVE_SELECTOR = "a, button, input, .cap-card, canvas";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer || reduceMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let ringX = window.innerWidth / 2;
    let ringY = window.innerHeight / 2;
    let targetX = ringX;
    let targetY = ringY;
    let raf = 0;

    function onMove(e: PointerEvent) {
      document.body.classList.add("cursor-ready");
      targetX = e.clientX;
      targetY = e.clientY;
      dot!.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
      kickLoop();
    }

    // once the ring has caught up to the pointer there's nothing left to
    // animate — stop scheduling frames instead of running this forever, and
    // don't run at all while the tab is backgrounded
    function loop() {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      ring!.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%,-50%)`;
      const settled = Math.abs(targetX - ringX) < 0.1 && Math.abs(targetY - ringY) < 0.1;
      if (!settled && document.visibilityState !== "hidden") {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    }

    function kickLoop() {
      if (!raf && document.visibilityState !== "hidden") raf = requestAnimationFrame(loop);
    }
    kickLoop();

    function onVisibilityChange() {
      if (document.visibilityState !== "hidden") kickLoop();
    }
    document.addEventListener("visibilitychange", onVisibilityChange);

    function onOver(e: PointerEvent) {
      if ((e.target as HTMLElement).closest(INTERACTIVE_SELECTOR)) ring!.classList.add("is-active");
    }
    function onOut(e: PointerEvent) {
      if ((e.target as HTMLElement).closest(INTERACTIVE_SELECTOR)) ring!.classList.remove("is-active");
    }

    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.body.classList.remove("cursor-ready");
    };
  }, [reduceMotion]);

  return (
    <>
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true" />
    </>
  );
}
