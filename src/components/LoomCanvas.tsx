import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

const WARP_COUNT = 14;
const WEFT_COUNT = 10;

export default function LoomCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0,
      h = 0,
      dpr = 1,
      raf = 0;
    let mouseX = 0.5,
      mouseY = 0.5;
    let dragIndex = -1;
    let isDragging = false;

    const warpState = Array.from({ length: WARP_COUNT + 1 }, () => ({ offset: 0, velocity: 0 }));

    function resizeCanvas() {
      const parent = canvas!.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function nearestWarpIndex(x: number) {
      const i = Math.round((x / w) * WARP_COUNT);
      return Math.max(0, Math.min(WARP_COUNT, i));
    }

    function drawLoom(t: number) {
      ctx!.clearRect(0, 0, w, h);

      const parallaxX = (mouseX - 0.5) * 14;
      const parallaxY = (mouseY - 0.5) * 14;

      for (const s of warpState) {
        if (s.offset !== 0 || s.velocity !== 0) {
          const spring = -0.02 * s.offset;
          s.velocity = (s.velocity + spring) * 0.9;
          s.offset += s.velocity;
          if (Math.abs(s.offset) < 0.05 && Math.abs(s.velocity) < 0.05) {
            s.offset = 0;
            s.velocity = 0;
          }
        }
      }

      for (let i = 0; i <= WARP_COUNT; i++) {
        const baseX = (i / WARP_COUNT) * w;
        const x = baseX + parallaxX * (i / WARP_COUNT - 0.5);
        const wobble = Math.sin(t / 1400 + i) * 3;
        const pluck = warpState[i].offset;
        ctx!.beginPath();
        ctx!.moveTo(x + wobble, 0);
        ctx!.quadraticCurveTo(x + pluck, h / 2, x - wobble, h);
        const isGold = i % 5 === 0;
        const active = Math.abs(pluck) > 1;
        ctx!.strokeStyle = active
          ? "rgba(245,131,106,0.85)"
          : isGold
            ? "rgba(232,101,79,0.5)"
            : "rgba(32,37,43,0.1)";
        ctx!.lineWidth = active ? 1.8 : isGold ? 1.2 : 1;
        ctx!.stroke();
      }

      for (let j = 0; j <= WEFT_COUNT; j++) {
        const y = (j / WEFT_COUNT) * h + parallaxY * (j / WEFT_COUNT - 0.5);
        ctx!.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const wave = Math.sin(x / 60 + t / 900 + j * 0.6) * 4;
          if (x === 0) ctx!.moveTo(x, y + wave);
          else ctx!.lineTo(x, y + wave);
        }
        const isTeal = j % 4 === 0;
        ctx!.strokeStyle = isTeal ? "rgba(201,123,90,0.5)" : "rgba(32,37,43,0.08)";
        ctx!.lineWidth = isTeal ? 1.2 : 1;
        ctx!.stroke();
      }

      ctx!.fillStyle = "rgba(232,101,79,0.55)";
      for (let i = 2; i < WARP_COUNT; i += 4) {
        for (let j = 2; j < WEFT_COUNT; j += 3) {
          const x = (i / WARP_COUNT) * w;
          const y = (j / WEFT_COUNT) * h + Math.sin(x / 60 + t / 900 + j * 0.6) * 4;
          ctx!.beginPath();
          ctx!.arc(x, y, 1.6, 0, Math.PI * 2);
          ctx!.fill();
        }
      }
    }

    // ---- visibility gating: same rationale as the WebGL scene — don't keep
    // redrawing every frame once this canvas has scrolled out of view or the
    // tab is backgrounded. ----
    let inView = true;
    let tabVisible = document.visibilityState !== "hidden";
    let loopRunning = false;

    function wantsLoop() {
      return !reduceMotion && inView && tabVisible;
    }

    function kickLoop() {
      if (loopRunning || !wantsLoop()) return;
      loopRunning = true;
      raf = requestAnimationFrame(loop);
    }

    function loop(t: number) {
      drawLoom(t);
      if (wantsLoop()) {
        raf = requestAnimationFrame(loop);
      } else {
        loopRunning = false;
      }
    }

    resizeCanvas();
    drawLoom(0);
    kickLoop();

    const parent = canvas.parentElement!;

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) kickLoop();
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(canvas);

    function onVisibilityChange() {
      tabVisible = document.visibilityState !== "hidden";
      if (tabVisible) kickLoop();
    }
    document.addEventListener("visibilitychange", onVisibilityChange);

    function onResize() {
      resizeCanvas();
      if (reduceMotion) drawLoom(0);
    }
    function onPointerMove(e: PointerEvent) {
      const rect = parent.getBoundingClientRect();
      mouseX = (e.clientX - rect.left) / rect.width;
      mouseY = (e.clientY - rect.top) / rect.height;
      if (isDragging && dragIndex >= 0 && !reduceMotion) {
        const localX = e.clientX - rect.left;
        const restX = (dragIndex / WARP_COUNT) * w;
        warpState[dragIndex].offset = Math.max(-70, Math.min(70, localX - restX));
        warpState[dragIndex].velocity = 0;
      }
    }
    function onPointerDown(e: PointerEvent) {
      const rect = parent.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      dragIndex = nearestWarpIndex(localX);
      isDragging = true;
    }
    function onPointerUp() {
      if (isDragging && dragIndex >= 0) {
        warpState[dragIndex].velocity += warpState[dragIndex].offset * -0.15;
      }
      isDragging = false;
      dragIndex = -1;
    }

    window.addEventListener("resize", onResize);
    parent.addEventListener("pointermove", onPointerMove);
    if (!reduceMotion) {
      parent.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointerup", onPointerUp);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", onResize);
      parent.removeEventListener("pointermove", onPointerMove);
      parent.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [reduceMotion]);

  return <canvas ref={canvasRef} className="block h-full w-full" />;
}
