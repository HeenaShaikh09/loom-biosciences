import { useState } from "react";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

const STEPS = [
  {
    title: "Design",
    body: "Genetic circuits are modeled computationally against our regulatory atlas, simulating expression before a single base is ordered.",
    detail: "Typical turnaround: 10–15 days from target to locked construct design.",
  },
  {
    title: "Synthesize",
    body: "Designed constructs are synthesized and assembled in-house at high fidelity, ready for integration within days, not months.",
    detail: "Turnaround: 5–8 days. In-house synthesis means no third-party queue.",
  },
  {
    title: "Weave",
    body: "Context-aware integration places each construct precisely within the mapped weave of the host genome.",
    detail: "Median off-target rate across validated programs: 0.02%.",
  },
  {
    title: "Validate",
    body: "Multi-omic verification confirms the new thread performs as designed — and that the surrounding fabric is intact.",
    detail: "RNA-seq, ATAC-seq, and functional assays run in parallel, not in series.",
  },
];

export default function Technology() {
  const [open, setOpen] = useState(0);

  return (
    <section id="technology" className="bg-ocean-glow fade-to-paper px-6 py-28 text-inktext">
      <div className="mx-auto max-w-container">
        <Reveal className="mx-auto mb-16 max-w-[720px] text-center" float floatAmount={4} floatDuration={6.5}>
          <p className="eyebrow">Technology</p>
          <h2 className="text-inktext">
            One pipeline, four passes
            <br />
            of the shuttle.
          </h2>
          <p className="mx-auto mt-4 max-w-[46ch] text-[19px] leading-relaxed text-ash">
            Every program moves through the same four passes — design, synthesize, weave, validate — each one
            closing the loop before the next thread is laid.
          </p>
        </Reveal>

        <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => {
            const isOpen = open === i;
            return (
              <Reveal
                as="li"
                key={step.title}
                delay={i * 0.08}
                float
                floatAmount={6}
                floatDuration={4.5 + (i % 4) * 0.4}
              >
                <TiltCard
                  max={5}
                  lift={8}
                  onHoverChange={(hovering) => setOpen((prev) => (hovering ? i : prev === i ? -1 : prev))}
                  className={`rounded-xl border bg-ink-2 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.6)] transition-colors duration-500 ${
                    isOpen ? "border-gold/40 shadow-[0_22px_50px_-20px_rgba(203,70,48,0.3)]" : "border-inktext/10 hover:border-inktext/20"
                  }`}
                >
                  <button
                    type="button"
                    className="flex w-full items-center gap-3.5 px-7 pb-4 pt-8 text-left"
                    aria-expanded={isOpen}
                    onFocus={() => setOpen(i)}
                    onBlur={() => setOpen((prev) => (prev === i ? -1 : prev))}
                  >
                    <span className="font-mono text-[14px] text-gold-bright">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="flex-1 text-cream">{step.title}</h3>
                    <span className="pipeline__toggle relative h-[18px] w-[18px] shrink-0" aria-hidden="true">
                      <span
                        className={`absolute left-0.5 right-0.5 top-2 h-px transition-colors ${isOpen ? "bg-gold" : "bg-ash"}`}
                      />
                      <span
                        className={`absolute bottom-0.5 left-2 top-0.5 w-px bg-ash transition-transform ${isOpen ? "rotate-90 opacity-0" : ""}`}
                      />
                    </span>
                  </button>

                  {/* always-visible preview line, even while collapsed */}
                  <p className="px-7 pb-6 text-[16px] leading-relaxed text-mist line-clamp-2">{step.body}</p>

                  <div
                    className="overflow-hidden px-7 transition-[max-height,opacity] duration-500"
                    style={{ maxHeight: isOpen ? 140 : 0, opacity: isOpen ? 1 : 0 }}
                  >
                    <p className="border-t border-cream/15 pb-8 pt-4 font-mono text-[14px] leading-relaxed text-mist">
                      {step.detail}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </ol>
        <p className="mt-5 text-center font-mono text-[13px] text-ash">Hover a pass to see how it&rsquo;s measured.</p>
      </div>
    </section>
  );
}
