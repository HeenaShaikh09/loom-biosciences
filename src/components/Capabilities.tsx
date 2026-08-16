import { useState } from "react";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

const CARDS = [
  {
    title: "Gene Circuit Design",
    front: "Computational modeling of regulatory logic, from single-switch expression to multi-gene programs.",
    back: "We start from a truth table of desired cell states, then search enhancer and promoter combinations in simulation before anything is queued for synthesis.",
    icon: (
      <path d="M8 8v24M20 8v24M32 8v24M4 14h32M4 26h32" stroke="currentColor" strokeWidth="1.4" />
    ),
  },
  {
    title: "Cell Line Engineering",
    front: "Stable, GMP-ready lines engineered for reproducible expression across scale-up.",
    back: "Clonal lines are screened across 40+ generations for expression stability before they're ever handed to manufacturing.",
    icon: (
      <>
        <circle cx="20" cy="20" r="15" stroke="currentColor" strokeWidth="1.4" />
        <path d="M20 5v30M5 20h30" stroke="currentColor" strokeWidth="1.4" />
      </>
    ),
  },
  {
    title: "Regulatory Atlas Mapping",
    front: "Chromatin and enhancer maps for target cell types, built before design begins.",
    back: "ATAC-seq and ChIP-seq data from the target tissue are layered into a single map our design software queries directly.",
    icon: <path d="M6 20c4-10 24-10 28 0M6 20c4 10 24 10 28 0" stroke="currentColor" strokeWidth="1.4" fill="none" />,
  },
  {
    title: "Synthetic Promoter Libraries",
    front: "Characterized promoter and enhancer parts, tuned for tissue- and dose-specific expression.",
    back: "Every part in the library carries a measured strength and tissue-specificity score — not just a name.",
    icon: <path d="M6 10h28M6 20h28M6 30h28M14 6v28" stroke="currentColor" strokeWidth="1.4" />,
  },
  {
    title: "Preclinical Validation",
    front: "Multi-omic and functional assays confirming on-target performance ahead of IND filing.",
    back: "On-target and off-target activity are scored together, so a program only advances once both numbers clear the bar.",
    icon: <path d="M7 7h26v26H7zM7 20h26M20 7v26" stroke="currentColor" strokeWidth="1.4" fill="none" />,
  },
  {
    title: "Manufacturing Partnerships",
    front: "Tech transfer support with a global network of GMP manufacturing partners.",
    back: "We hand off a validated process file, not just a cell line, so tech transfer doesn't start from zero.",
    icon: <path d="M8 32V16l12-10 12 10v16M8 32h24" stroke="currentColor" strokeWidth="1.4" fill="none" />,
  },
];

export default function Capabilities() {
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});

  return (
    <section id="capabilities" className="bg-ocean-glow bg-ocean-glow--soft px-6 py-28">
      <div className="mx-auto max-w-container">
        <Reveal className="mx-auto mb-16 max-w-[720px] text-center" float floatAmount={4} floatDuration={6.5}>
          <p className="eyebrow">Capabilities</p>
          <h2>
            Built for programs that can&rsquo;t
            <br />
            afford to unravel.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card, i) => {
            const isFlipped = !!flipped[i];
            return (
              <Reveal
                key={card.title}
                delay={(i % 3) * 0.08}
                className="cap-card bg-paper"
                float
                floatAmount={7}
                floatDuration={4.2 + (i % 3) * 0.5}
              >
                <TiltCard
                  className="h-full w-full"
                  max={6}
                  lift={8}
                  onHoverChange={(hovering) => setFlipped((f) => ({ ...f, [i]: hovering }))}
                >
                  <button
                    type="button"
                    className="cap-card__inner"
                    aria-pressed={isFlipped}
                    onFocus={() => setFlipped((f) => ({ ...f, [i]: true }))}
                    onBlur={() => setFlipped((f) => ({ ...f, [i]: false }))}
                  >
                    <span className="cap-card__face cap-card__face--front bg-paper transition-colors hover:bg-paper-2">
                      <svg viewBox="0 0 40 40" aria-hidden="true" className="mb-[22px] h-[34px] w-[34px] text-inktext">
                        {card.icon}
                      </svg>
                      <h3 className="mb-2.5 text-inktext">{card.title}</h3>
                      <p className="text-[16px] leading-relaxed text-inktext-soft">{card.front}</p>
                      <span className="mt-auto pt-[18px] font-mono text-[12px] uppercase tracking-[0.06em] text-[#C13119]">
                        How it works →
                      </span>
                    </span>
                    <span className="cap-card__face cap-card__face--back bg-ink">
                      <h3 className="mb-2.5 text-cream">{card.title}</h3>
                      <p className="text-[16px] leading-relaxed text-mist">{card.back}</p>
                    </span>
                  </button>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-6 text-center font-mono text-[13px] text-inktext-soft">Hover a card to see how it works.</p>
      </div>
    </section>
  );
}
