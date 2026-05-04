import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useCountUp } from "../lib/useCountUp";
import { Reveal } from "../lib/Reveal";

type Stat = {
  prefix?: string;
  value: number | null;
  display?: string;
  suffix?: string;
  label: string;
  caption: string;
};

const STATS: Stat[] = [
  {
    value: 8,
    suffix: "×",
    label: "More monthly leads",
    caption:
      "Average uplift across active SEO + Ads clients in the first six months. We show you the maths every month.",
  },
  {
    value: 60,
    suffix: " days",
    label: "To Google page 1",
    caption:
      "From kickoff to first commercial keyword on the first page. Some clients move faster; the figure is the median.",
  },
  {
    prefix: "+",
    value: 100,
    label: "5-star Google reviews",
    caption:
      "Verified by Google. Read every single one — including the long ones — on our public profile.",
  },
  {
    value: null,
    display: "Since 2018",
    label: "Founder-led, plain English",
    caption:
      "Seven years of running the engine for UK businesses. Same team you meet in the proposal call ships the work.",
  },
];

/**
 * Metrics — Apple bento grid blueprint.
 * Section header in container. Below: 2x2 grid of large rounded white cards
 * on the light surface, each with an enormous statistic, label, and caption.
 */
export function Metrics() {
  return (
    <section
      id="metrics"
      data-surface="light"
      className="surface-light relative pt-20 sm:pt-24 md:pt-28 pb-20 sm:pb-24 md:pb-28"
    >
      <div className="container-v3">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 items-end">
          <div>
            <Reveal>
              <p className="eyebrow text-ink-muted">The numbers</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                className="mt-5 max-w-[18ch] balance text-ink"
                style={{
                  fontSize: "clamp(40px, 6vw, 84px)",
                  lineHeight: "1.0",
                  letterSpacing: "-0.034em",
                  fontWeight: 700,
                }}
              >
                Numbers we'd
                <span className="text-ink/55"> put in writing.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <p className="text-[16px] sm:text-[17px] text-ink-soft leading-relaxed max-w-[480px] lg:justify-self-end">
              No vanity metrics. No hand-waving. The maths below is what actually
              moved for the businesses we work with.
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 sm:mt-14 md:mt-16 grid gap-4 sm:gap-5 grid-cols-1 md:grid-cols-2">
          {STATS.map((s, i) => (
            <StatCard key={i} stat={s} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const cardRef = useRef<HTMLLIElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive(true);
      },
      { rootMargin: "-15% 0px -15% 0px", threshold: 0 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <motion.li
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.7, delay: 0.05 * index, ease: [0.22, 1, 0.36, 1] }}
      className="relative bg-white rounded-[28px] sm:rounded-[36px] border border-ink/8 overflow-hidden p-8 sm:p-10 md:p-12 min-h-[320px] sm:min-h-[380px] flex flex-col justify-between"
    >
      <div className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.18em] text-ink-muted">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span className="h-px w-6 bg-ink/15" />
        <span>{stat.label}</span>
      </div>

      <div className="my-6">
        <BigNumber stat={stat} active={active} />
      </div>

      <p className="text-[14.5px] sm:text-[15.5px] text-ink-soft leading-relaxed max-w-[420px]">
        {stat.caption}
      </p>
    </motion.li>
  );
}

function BigNumber({ stat, active }: { stat: Stat; active: boolean }) {
  if (stat.value === null) {
    return (
      <span
        className="block text-ink"
        style={{
          fontSize: "clamp(56px, 8vw, 120px)",
          lineHeight: "0.92",
          letterSpacing: "-0.045em",
          fontWeight: 700,
        }}
      >
        {stat.display}
      </span>
    );
  }
  return <CountedNumber stat={stat} active={active} />;
}

function CountedNumber({ stat, active }: { stat: Stat; active: boolean }) {
  const { ref, value } = useCountUp(stat.value!);
  return (
    <span
      ref={ref as never}
      className="block text-ink"
      style={{
        fontSize: "clamp(56px, 8vw, 120px)",
        lineHeight: "0.92",
        letterSpacing: "-0.045em",
        fontWeight: 700,
      }}
    >
      {stat.prefix ?? ""}
      {active ? value.toLocaleString("en-GB") : 0}
      <span className="text-ink/55">{stat.suffix ?? ""}</span>
    </span>
  );
}
