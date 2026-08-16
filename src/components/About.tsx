import Reveal from "./Reveal";
import { useCountUp } from "../hooks/useCountUp";
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function About() {
  const reduceMotion = useReducedMotion();
  const [motifsRef, motifsDisplay] = useCountUp({ target: 6000, suffix: "+", reduceMotion });
  const [rateRef, rateDisplay] = useCountUp({ target: 0.02, decimals: 2, suffix: "%", reduceMotion });

  return (
    <section id="platform" className="bg-ocean-glow px-6 py-28">
      <div className="mx-auto grid max-w-container grid-cols-1 gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-[72px]">
        <Reveal className="md:sticky md:top-[120px] md:self-start" float floatAmount={5} floatDuration={6}>
          <p className="eyebrow">The Loom Thesis</p>
          <h2>
            Every genome is a fabric.
            <br />
            We learn its weave before
            <br />
            we touch a single thread.
          </h2>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-5 max-w-[56ch] text-[18px] leading-relaxed text-inktext-soft">
              Conventional editing tools treat DNA as a sequence to cut. We start upstream of the cut: mapping the
              regulatory context around a gene — the promoters, enhancers, and chromatin structure that behave like
              the warp threads holding a pattern in place.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mb-5 max-w-[56ch] text-[18px] leading-relaxed text-inktext-soft">
              Only once that surrounding weave is understood do we insert a new thread. The result is an edit that
              lands exactly where intended, expresses on schedule, and leaves the rest of the fabric undisturbed.
            </p>
          </Reveal>
          <Reveal delay={0.16} className="mt-9 flex flex-wrap gap-12" float floatAmount={6} floatDuration={5.2}>
            <div>
              <span ref={motifsRef as any} className="block font-display text-[40px] font-medium text-inktext">
                {motifsDisplay}
              </span>
              <span className="mt-1.5 block max-w-[20ch] font-mono text-[13px] text-inktext-soft">
                Regulatory motifs mapped
              </span>
            </div>
            <div>
              <span ref={rateRef as any} className="block font-display text-[40px] font-medium text-inktext">
                {rateDisplay}
              </span>
              <span className="mt-1.5 block max-w-[20ch] font-mono text-[13px] text-inktext-soft">
                Off-target rate, validated lines
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
