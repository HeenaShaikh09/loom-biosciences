import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import { useCountUp } from "../hooks/useCountUp";
import { useReducedMotion } from "../hooks/useReducedMotion";

const STATS = [
  {
    target: 420,
    suffix: "+",
    fill: 84,
    label: "Gene circuits engineered",
    note: "Across 60+ active programs since 2019, spanning oncology, rare disease, and agricultural biotech.",
  },
  {
    target: 97.4,
    decimals: 1,
    suffix: "%",
    fill: 97,
    label: "Edit fidelity, validated programs",
    note: "Measured as on-target edits confirmed by amplicon sequencing across all validated lines.",
  },
  {
    target: 3.2,
    decimals: 1,
    suffix: "M",
    fill: 91,
    label: "Base pairs synthesized to date",
    note: "All synthesized in-house — no third-party vendor queue in the critical path.",
  },
  {
    target: 14,
    suffix: "",
    fill: 60,
    label: "Countries running Loom programs",
    note: "Partner labs and manufacturing sites across North America, Europe, and Asia-Pacific.",
  },
];

function StatCard({ stat, index }: { stat: (typeof STATS)[number]; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();
  const [numRef, display] = useCountUp({
    target: stat.target,
    decimals: stat.decimals ?? 0,
    suffix: stat.suffix,
    reduceMotion,
  });

  return (
    <Reveal delay={index * 0.1} float floatAmount={7} floatDuration={4.8 + (index % 4) * 0.5}>
      <TiltCard max={5} lift={6} className="rounded-xl" onHoverChange={setExpanded}>
        <button
          type="button"
          className="flex w-full flex-col gap-3.5 rounded-xl p-3 text-left transition-colors hover:bg-inktext/5"
          aria-expanded={expanded}
          onFocus={() => setExpanded(true)}
          onBlur={() => setExpanded(false)}
        >
          <div className="relative h-0.5 w-full bg-inktext/10">
            <motion.span
              className="absolute inset-y-0 left-0 bg-gold"
              initial={{ width: "0%" }}
              whileInView={{ width: `${stat.fill}%` }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.4, ease: [0.22, 0.61, 0.36, 1] }}
            />
          </div>
          <span ref={numRef as any} className="font-display text-[44px] font-medium text-inktext">
            {display}
          </span>
          <span className="max-w-[22ch] font-mono text-[13px] text-ash">{stat.label}</span>
          <span
            className="impact-stat__note max-w-[26ch] text-[14px] leading-relaxed text-teal"
            style={
              expanded
                ? { maxHeight: 120, opacity: 1, marginTop: 2 }
                : { maxHeight: 0, opacity: 0 }
            }
          >
            {stat.note}
          </span>
        </button>
      </TiltCard>
    </Reveal>
  );
}

export default function Impact() {
  return (
    <section id="impact" className="bg-ocean-glow px-6 py-28 text-inktext">
      <div className="mx-auto max-w-container">
        <Reveal className="mx-auto mb-16 max-w-[720px] text-center" float floatAmount={4} floatDuration={6.5}>
          <p className="eyebrow">Impact</p>
          <h2 className="text-inktext">
            Measured the way we build:
            <br />
            thread by thread.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <StatCard stat={stat} index={i} key={stat.label} />
          ))}
        </div>
        <p className="mt-10 text-center font-mono text-[13px] text-ash">Hover a number for the detail behind it.</p>
      </div>
    </section>
  );
}
