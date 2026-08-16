import { Suspense, lazy, useEffect, useRef } from "react";
import gsap from "gsap";
import { motion, useScroll, useTransform } from "framer-motion";
import LoomCanvas from "./LoomCanvas";
import MagneticButton from "./MagneticButton";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useWebGLSupported } from "../hooks/useWebGLSupported";

const LoomScene3D = lazy(() => import("./LoomScene3D"));

export default function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const webglSupported = useWebGLSupported();

  // scroll-linked parallax: the diagonal 3D backdrop drifts and settles while
  // the centered copy lifts and fades as the hero scrolls out of view
  const { scrollYProgress } = useScroll({ target: rootRef, offset: ["start start", "end start"] });
  // scaleX is pushed well past scaleY on purpose: the helix is a tall, narrow
  // composition, so a uniform scale leaves the left/right edges of wide
  // viewports showing plain background. Stretching X specifically closes
  // that gap without distorting the vertical read of the strands.
  const bgScaleX = useTransform(scrollYProgress, [0, 1], [1.85, 2.05]);
  const bgScaleY = useTransform(scrollYProgress, [0, 1], [1.4, 1.55]);
  const bgRotate = useTransform(scrollYProgress, [0, 1], [-7, -2]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (reduceMotion) {
      root.querySelectorAll(".reveal-line, .reveal-up").forEach((el) => el.classList.add("is-visible", "opacity-100"));
      return;
    }

    gsap.to(root.querySelectorAll(".reveal-line"), {
      y: 0,
      duration: 1,
      ease: "power3.out",
      stagger: 0.08,
      delay: 0.9,
      onStart: () => root.querySelectorAll(".reveal-line").forEach((el) => el.classList.add("is-visible")),
    });
    gsap.to(root.querySelectorAll(".reveal-up"), {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.1,
      delay: 1.35,
    });
  }, [reduceMotion]);

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-ocean-glow fade-to-paper px-6 pb-20 pt-[140px] text-inktext"
    >
      {/* full-bleed diagonal 3D visual — the "double weave" sits behind everything,
          oversized and tilted so it reads corner-to-corner rather than boxed in a panel.
          Inset is generous (-45%) because the scaleX stretch below needs runway to move
          within before it clips against the container edge. */}
      <motion.div
        className="pointer-events-auto absolute inset-[-45%]"
        style={
          reduceMotion
            ? { rotate: -7, scaleX: 1.85, scaleY: 1.4 }
            : { scaleX: bgScaleX, scaleY: bgScaleY, rotate: bgRotate, y: bgY }
        }
        aria-hidden="true"
      >
        {webglSupported ? (
          <Suspense fallback={<LoomCanvas />}>
            <LoomScene3D />
          </Suspense>
        ) : (
          <LoomCanvas />
        )}
      </motion.div>

      {/* legibility scrim so the diagonal visual reads as atmosphere, not noise */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-paper/55 via-paper/15 to-paper/75" />

      <motion.div
        className="relative z-10 mx-auto max-w-[760px] rounded-[32px] bg-paper/80 px-8 py-14 text-center shadow-[0_40px_90px_-50px_rgba(32,37,43,0.45)] backdrop-blur-md sm:px-14 sm:py-16"
        style={reduceMotion ? undefined : { y: textY, opacity: textOpacity }}
      >
        <p className="eyebrow reveal-line-wrap justify-center">
          <span className="reveal-line">Precision Cell &amp; Gene Engineering</span>
        </p>
        <h1 className="font-display text-[clamp(40px,8vw,84px)] font-medium leading-[1.02]">
          <span className="reveal-line-wrap block">
            <span className="reveal-line block">Biology,</span>
          </span>
          <span className="reveal-line-wrap block">
            <span className="reveal-line block italic text-gold">rewoven</span>
          </span>
          <span className="reveal-line-wrap block">
            <span className="reveal-line block">with precision.</span>
          </span>
        </h1>
        <p
          className="reveal-up mx-auto mt-6 max-w-[46ch] text-[19px] leading-relaxed text-ash opacity-0"
          style={{ transform: "translateY(18px)" }}
        >
          We engineer living cells the way a weaver engineers cloth — thread by thread, pattern by pattern —
          until function follows design, not chance.
        </p>

        <div className="reveal-up mt-9 flex flex-wrap justify-center gap-3.5 opacity-0" style={{ transform: "translateY(18px)" }}>
          <div className="idle-float flex flex-wrap justify-center gap-3.5">
            <MagneticButton href="#platform">See the Platform</MagneticButton>
            <MagneticButton href="#technology" variant="ghost">
              Read the Research
            </MagneticButton>
          </div>
        </div>

        <div className="reveal-up mt-14 opacity-0" style={{ transform: "translateY(18px)" }}>
          <dl className="idle-float idle-float--slow flex flex-wrap justify-center gap-10">
            <div className="flex flex-col items-center gap-1">
              <dt className="font-mono text-[12px] uppercase tracking-[0.1em] text-ash">Founded</dt>
              <dd className="m-0 text-[15px] text-inktext">2019</dd>
            </div>
            <div className="flex flex-col items-center gap-1">
              <dt className="font-mono text-[12px] uppercase tracking-[0.1em] text-ash">HQ</dt>
              <dd className="m-0 text-[15px] text-inktext">Boston, MA</dd>
            </div>
            <div className="flex flex-col items-center gap-1">
              <dt className="font-mono text-[12px] uppercase tracking-[0.1em] text-ash">Focus</dt>
              <dd className="m-0 text-[15px] text-inktext">Cell &amp; gene therapeutics</dd>
            </div>
          </dl>
        </div>
      </motion.div>

      <span className="pointer-events-none absolute bottom-24 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[11px] tracking-[0.1em] text-ash">
        THE DOUBLE WEAVE — DRAG TO SPIN
      </span>

      <a
        href="#platform"
        aria-label="Scroll to next section"
        className="absolute bottom-7 left-1/2 h-[46px] w-px -translate-x-1/2 bg-inktext/25"
      >
        <span className="scroll-cue-dot absolute -left-[2px] top-0 h-[5px] w-[5px] rounded-full bg-gold" />
      </a>
    </section>
  );
}
