import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { caseStudies } from "../content";
import type { CaseStudy } from "../content";
import { Reveal } from "../lib/Reveal";

const ACCENT_GRAD: Record<CaseStudy["accent"], string> = {
  orange: "linear-gradient(135deg, #FFB23D 0%, #F05F22 55%, #EC178D 100%)",
  pink: "linear-gradient(135deg, #F05F22 0%, #EC178D 55%, #D332FF 100%)",
  violet: "linear-gradient(135deg, #EC178D 0%, #9A2FC6 55%, #4A1E8C 100%)",
};

const AUTOPLAY_MS = 7000;

/**
 * ClientCases — Apple Watch Series 11 "Why Apple Watch" blueprint.
 * One client case = one full screen.
 *  - Section header in container (eyebrow + h2 + sub)
 *  - Full-bleed horizontal slider; each slide is a viewport-filling rounded
 *    card (light grey) with two-column internal layout: copy + visual.
 *  - Bottom controls: pill of dots (current is wider) + circular pause/play.
 *  - Auto-advances every 7s (paused on hover, when tab hidden, or by user).
 */
export function ClientCases() {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);

  const goTo = useCallback((idx: number) => {
    const track = trackRef.current;
    const slide = slideRefs.current[idx];
    if (!track || !slide) return;
    track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: "smooth" });
  }, []);

  const next = useCallback(() => {
    const idx = (activeIdx + 1) % caseStudies.length;
    goTo(idx);
  }, [activeIdx, goTo]);

  const prev = useCallback(() => {
    const idx = (activeIdx - 1 + caseStudies.length) % caseStudies.length;
    goTo(idx);
  }, [activeIdx, goTo]);

  // Track active slide via IntersectionObserver — picks the slide most visible
  // in the scroll container.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const obs = new IntersectionObserver(
      (entries) => {
        let best: IntersectionObserverEntry | null = null;
        for (const e of entries) {
          if (e.isIntersecting && (!best || e.intersectionRatio > best.intersectionRatio)) {
            best = e;
          }
        }
        if (best) {
          const idx = slideRefs.current.findIndex((el) => el === best!.target);
          if (idx !== -1) setActiveIdx(idx);
        }
      },
      { root: track, threshold: [0.4, 0.6, 0.8] },
    );
    slideRefs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Auto-advance — only while the section is on-screen, not user-paused, not
  // hovered, and the tab is visible.
  useEffect(() => {
    if (paused || hovering) return;
    const track = trackRef.current;
    if (!track) return;

    let visible = false;
    const sectionObs = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.35 },
    );
    sectionObs.observe(track);

    const tick = () => {
      if (!visible || document.hidden) return;
      next();
    };
    const id = window.setInterval(tick, AUTOPLAY_MS);
    return () => {
      window.clearInterval(id);
      sectionObs.disconnect();
    };
  }, [paused, hovering, next]);

  return (
    <section
      id="cases"
      data-surface="dark"
      className="surface-dark relative overflow-hidden pt-20 sm:pt-24 md:pt-28 pb-14 sm:pb-16 md:pb-20"
    >
      {/* Section heading (in container) */}
      <div className="container-v3">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 items-end">
          <div>
            <Reveal>
              <p className="eyebrow text-white/55">Client cases</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                className="mt-5 max-w-[18ch] balance text-white"
                style={{
                  fontSize: "clamp(40px, 6vw, 84px)",
                  lineHeight: "1.0",
                  letterSpacing: "-0.034em",
                  fontWeight: 700,
                }}
              >
                Real numbers.
                <span className="text-white/55"> Real businesses.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <p className="text-[16px] sm:text-[17px] text-white/65 leading-relaxed max-w-[480px] lg:justify-self-end">
              Five UK businesses across five industries. The same outcome:
              measurable growth you can read off a dashboard.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Full-bleed slider */}
      <div
        ref={trackRef}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        className="snap-x mt-10 sm:mt-12 md:mt-14 flex overflow-x-auto"
        style={{ scrollSnapType: "x mandatory", scrollPaddingLeft: 0 }}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            next();
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            prev();
          }
        }}
      >
        {caseStudies.map((cs, i) => (
          <CaseSlide
            key={cs.slug}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            study={cs}
            index={i}
          />
        ))}
      </div>

      {/* Apple-style controls — pill of dots + pause/play */}
      <div className="container-v3 mt-8 sm:mt-10 flex items-center justify-center gap-3">
        <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md px-3 py-2">
          <button
            type="button"
            aria-label="Previous case"
            onClick={prev}
            className="grid h-6 w-6 place-items-center rounded-full text-white/65 hover:text-white transition"
          >
            <ChevronLeft size={14} />
          </button>
          {caseStudies.map((cs, i) => (
            <button
              key={cs.slug}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to case ${i + 1}: ${cs.client}`}
              className={`h-1.5 rounded-full transition-all ${
                activeIdx === i ? "w-6 bg-white" : "w-1.5 bg-white/30 hover:bg-white/55"
              }`}
            />
          ))}
          <button
            type="button"
            aria-label="Next case"
            onClick={next}
            className="grid h-6 w-6 place-items-center rounded-full text-white/65 hover:text-white transition"
          >
            <ChevronRight size={14} />
          </button>
        </div>
        <button
          type="button"
          aria-label={paused ? "Resume autoplay" : "Pause autoplay"}
          onClick={() => setPaused((p) => !p)}
          className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md text-white/80 hover:text-white hover:bg-white/[0.12] transition"
        >
          {paused ? <Play size={12} fill="currentColor" /> : <Pause size={11} fill="currentColor" />}
        </button>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────── */
/*  CaseSlide — one full-screen slide                              */
/* ────────────────────────────────────────────────────────────── */

function monogram(client: string): string {
  return client
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

const CaseSlide = ({
  ref,
  study,
  index,
}: {
  ref: (el: HTMLElement | null) => void;
  study: CaseStudy;
  index: number;
}) => {
  return (
    <article
      ref={ref}
      className="snap-card flex-shrink-0 w-screen px-[max(20px,4vw)]"
      style={{ scrollSnapAlign: "center", scrollSnapStop: "always" }}
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${caseStudies.length}: ${study.client}`}
    >
      <div className="relative h-[78svh] min-h-[560px] w-full rounded-[28px] sm:rounded-[36px] overflow-hidden bg-[#f5f5f7] text-ink">
        <div className="grid h-full md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          {/* Left — copy */}
          <div className="flex flex-col justify-between p-7 sm:p-10 md:p-12 lg:p-16 order-2 md:order-1">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-ink-muted">
                <span>{study.industry}</span>
                <span className="h-px w-6 bg-ink/15" />
                <span>{study.location}</span>
              </div>

              <p
                className="mt-5 sm:mt-7 text-ink"
                style={{
                  fontSize: "clamp(13px, 1.1vw, 15px)",
                  fontWeight: 600,
                  letterSpacing: "0.02em",
                }}
              >
                {study.client}
              </p>

              <h3
                className="mt-3 max-w-[16ch] balance text-ink"
                style={{
                  fontSize: "clamp(34px, 4.6vw, 64px)",
                  lineHeight: "1.02",
                  letterSpacing: "-0.032em",
                  fontWeight: 600,
                }}
              >
                {study.headline.split(" ").slice(0, 3).join(" ")}{" "}
                <span className="text-ink/55">
                  {study.headline.split(" ").slice(3).join(" ")}
                </span>
              </h3>

              <p className="mt-5 sm:mt-7 max-w-[460px] text-[15.5px] sm:text-[16.5px] text-ink-soft leading-relaxed">
                {study.body}
              </p>
            </div>

            <div className="mt-8 sm:mt-10">
              <ul className="grid grid-cols-3 gap-x-4 gap-y-2 max-w-[460px]">
                {study.metrics.map((m) => (
                  <li key={m.label}>
                    <p
                      className="text-ink"
                      style={{
                        fontSize: "clamp(20px, 2vw, 28px)",
                        fontWeight: 700,
                        letterSpacing: "-0.025em",
                        lineHeight: "1.0",
                      }}
                    >
                      {m.value}
                    </p>
                    <p className="mt-1.5 text-[10.5px] uppercase tracking-[0.16em] text-ink-muted font-bold">
                      {m.label}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-1.5">
                {study.services.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-ink-soft border border-ink/8"
                  >
                    {s}
                  </span>
                ))}
                <span className="rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-ink-muted border border-ink/8">
                  {study.timeline}
                </span>
              </div>
            </div>
          </div>

          {/* Right — visual */}
          <div className="relative overflow-hidden order-1 md:order-2 min-h-[260px] md:min-h-0">
            <motion.div
              key={study.slug}
              initial={{ scale: 1.04 }}
              whileInView={{ scale: 1.0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ amount: 0.4, once: false }}
              aria-hidden
              className="absolute inset-0"
              style={{ background: ACCENT_GRAD[study.accent] }}
            />
            {/* Soft inner-shadow vignette + bottom darken so the metric reads */}
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(120% 80% at 70% 20%, rgba(255,255,255,0.30), transparent 60%), linear-gradient(180deg, rgba(15,8,32,0) 50%, rgba(15,8,32,0.45) 100%)",
              }}
            />
            <div className="grain" />

            {/* Faded monogram */}
            <span
              aria-hidden
              className="absolute inset-0 flex items-center justify-center text-white/22 select-none font-bold"
              style={{
                fontSize: "clamp(140px, 22vw, 280px)",
                letterSpacing: "-0.04em",
                lineHeight: "0.85",
              }}
            >
              {monogram(study.client)}
            </span>

            {/* Top-right industry chip — Apple-style mini caption */}
            <span className="absolute top-5 right-5 rounded-full bg-white/20 backdrop-blur-md text-white text-[10.5px] font-bold uppercase tracking-[0.18em] px-3 py-1.5 border border-white/20">
              {String(index + 1).padStart(2, "0")} / {String(caseStudies.length).padStart(2, "0")}
            </span>

            {/* Bottom-left big metric — like Apple's hero "From $399" anchor */}
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <p
                className="text-white drop-shadow-[0_2px_18px_rgba(15,8,32,0.6)]"
                style={{
                  fontSize: "clamp(40px, 5.4vw, 84px)",
                  fontWeight: 700,
                  lineHeight: "0.95",
                  letterSpacing: "-0.04em",
                }}
              >
                {study.metrics[0]?.value}
              </p>
              <span className="text-white/85 text-[11px] font-bold uppercase tracking-[0.18em] pb-2">
                {study.metrics[0]?.label}
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
