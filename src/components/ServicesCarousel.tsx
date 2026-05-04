import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, ArrowRight, Check } from "lucide-react";
import { services } from "../content";
import { Reveal } from "../lib/Reveal";

const VIDEO_FOR_KEY: Record<string, string> = {
  seo: "seo-logo.mp4",
  "google-ads": "google-ads-logo.mp4",
  social: "socials-logo.mp4",
  websites: "website-logo.mp4",
};

const AUTOPLAY_MS = 8000;

/**
 * ServicesCarousel — Apple "Why Apple Watch" feature-story slider.
 * Each service = one full-screen rounded card, swipe horizontally to advance.
 * Bottom: pill of dots + circular pause/play. Auto-advances.
 */
export function ServicesCarousel() {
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
    const idx = (activeIdx + 1) % services.length;
    goTo(idx);
  }, [activeIdx, goTo]);

  const prev = useCallback(() => {
    const idx = (activeIdx - 1 + services.length) % services.length;
    goTo(idx);
  }, [activeIdx, goTo]);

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
      id="services"
      data-surface="light"
      className="surface-light relative pt-20 sm:pt-24 md:pt-28 pb-14 sm:pb-16 md:pb-20"
    >
      <div className="container-v3">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 items-end">
          <div>
            <Reveal>
              <p className="eyebrow text-ink-muted">What we do</p>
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
                Four channels.
                <span className="text-ink/55"> One growth engine.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <p className="text-[16px] sm:text-[17px] text-ink-soft leading-relaxed max-w-[480px] lg:justify-self-end">
              SEO earns the visit. Ads buy the visit. Social warms them up. The
              site closes them. We run the whole engine, end-to-end.
            </p>
          </Reveal>
        </div>
      </div>

      <div
        ref={trackRef}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        className="snap-x mt-10 sm:mt-12 md:mt-14 flex overflow-x-auto"
        style={{ scrollSnapType: "x mandatory" }}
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
        {services.map((s, i) => (
          <ServiceSlide
            key={s.key}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            service={s}
            index={i}
          />
        ))}
      </div>

      {/* Apple-style controls */}
      <div className="container-v3 mt-8 sm:mt-10 flex items-center justify-center gap-3">
        <div className="flex items-center gap-1.5 rounded-full border border-ink/10 bg-white/70 backdrop-blur-md px-3 py-2 shadow-card">
          <button
            type="button"
            aria-label="Previous service"
            onClick={prev}
            className="grid h-6 w-6 place-items-center rounded-full text-ink/60 hover:text-ink transition"
          >
            <ChevronLeft size={14} />
          </button>
          {services.map((s, i) => (
            <button
              key={s.key}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to ${s.title}`}
              className={`h-1.5 rounded-full transition-all ${
                activeIdx === i ? "w-6 bg-ink" : "w-1.5 bg-ink/25 hover:bg-ink/45"
              }`}
            />
          ))}
          <button
            type="button"
            aria-label="Next service"
            onClick={next}
            className="grid h-6 w-6 place-items-center rounded-full text-ink/60 hover:text-ink transition"
          >
            <ChevronRight size={14} />
          </button>
        </div>
        <button
          type="button"
          aria-label={paused ? "Resume autoplay" : "Pause autoplay"}
          onClick={() => setPaused((p) => !p)}
          className="grid h-9 w-9 place-items-center rounded-full border border-ink/10 bg-white/70 backdrop-blur-md text-ink/75 hover:text-ink hover:bg-white transition shadow-card"
        >
          {paused ? <Play size={12} fill="currentColor" /> : <Pause size={11} fill="currentColor" />}
        </button>
      </div>
    </section>
  );
}

const ServiceSlide = ({
  ref,
  service,
  index,
}: {
  ref: (el: HTMLElement | null) => void;
  service: (typeof services)[number];
  index: number;
}) => {
  const videoFile = VIDEO_FOR_KEY[service.key];
  return (
    <article
      ref={ref}
      className="snap-card flex-shrink-0 w-screen px-[max(20px,4vw)]"
      style={{ scrollSnapAlign: "center", scrollSnapStop: "always" }}
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${services.length}: ${service.title}`}
    >
      <div className="relative h-[78svh] min-h-[560px] w-full rounded-[28px] sm:rounded-[36px] overflow-hidden bg-white shadow-card">
        <div className="grid h-full md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          {/* Left — copy */}
          <div className="flex flex-col justify-between p-7 sm:p-10 md:p-12 lg:p-16 order-2 md:order-1">
            <div>
              <p className="eyebrow text-ink-muted">{service.title}</p>
              <h3
                className="mt-5 max-w-[14ch] balance text-ink"
                style={{
                  fontSize: "clamp(32px, 4.4vw, 60px)",
                  lineHeight: "1.02",
                  letterSpacing: "-0.034em",
                  fontWeight: 600,
                }}
              >
                {service.promise}
              </h3>
              <p className="mt-5 sm:mt-6 max-w-[460px] text-[15.5px] sm:text-[17px] text-ink-soft leading-relaxed">
                {service.detail}
              </p>
            </div>

            <div className="mt-8">
              <ul className="space-y-2.5">
                {service.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-[14.5px] sm:text-[15.5px] text-ink-soft">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-ink text-white flex-shrink-0">
                      <Check size={11} strokeWidth={3} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="mt-7 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0071E3] hover:text-[#0077ED] transition"
              >
                Learn more <ArrowRight size={14} />
              </a>
            </div>
          </div>

          {/* Right — visual */}
          <div className="relative bg-surface-2 order-1 md:order-2 overflow-hidden min-h-[260px] md:min-h-0">
            {videoFile ? (
              <CardVideo file={videoFile} />
            ) : (
              <div className="absolute inset-0 grid place-items-center">
                <span className="text-[120px] font-bold text-ink/10 uppercase">
                  {service.title[0]}
                </span>
              </div>
            )}
            {/* Apple-style top-right counter chip */}
            <span className="absolute top-5 right-5 rounded-full bg-white/90 backdrop-blur-md text-ink text-[10.5px] font-bold uppercase tracking-[0.18em] px-3 py-1.5 border border-ink/8">
              {String(index + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

function CardVideo({ file }: { file: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    const tryPlay = () => v.play().catch(() => {});
    if (typeof IntersectionObserver === "undefined") {
      tryPlay();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) tryPlay();
        else v.pause();
      },
      { threshold: 0.1 },
    );
    io.observe(v);
    tryPlay();
    return () => io.disconnect();
  }, [file]);
  return (
    <motion.video
      ref={ref}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      // @ts-expect-error fetchpriority is missing from React types
      fetchpriority="low"
      className="absolute inset-0 h-full w-full object-cover"
      src={`${import.meta.env.BASE_URL}video/${file}`}
      aria-hidden
      initial={{ scale: 1.04 }}
      whileInView={{ scale: 1.0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ amount: 0.4, once: false }}
      {...({ "webkit-playsinline": "true", "x5-playsinline": "true" } as Record<string, string>)}
    />
  );
}
