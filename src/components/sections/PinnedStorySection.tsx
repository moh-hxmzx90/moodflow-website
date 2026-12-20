"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  cubicBezier,
  motion,
  MotionValue,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import { MOODS } from "@/lib/moods";
import { Reveal } from "../Reveal";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

interface MomentStep {
  number: string;
  eyebrow: string;
  title: string;
  body: string;
  cardClass: string;
  eyebrowClass: string;
  titleClass: string;
  bodyClass: string;
  counterClass: string;
  renderIllustration: (
    activated: boolean,
    isVisible: boolean,
    reducedMotion: boolean
  ) => React.ReactNode;
}

const EDITORIAL_EASE = cubicBezier(0.22, 1, 0.36, 1);

const FLOATING_CIRCLES = [
  { moodIdx: 0, x: "10%", y: "10%", size: 68 },
  { moodIdx: 1, x: "56%", y: "8%", size: 62 },
  { moodIdx: 2, x: "72%", y: "26%", size: 64 },
  { moodIdx: 3, x: "28%", y: "32%", size: 92, featured: true },
  { moodIdx: 4, x: "8%", y: "52%", size: 62 },
  { moodIdx: 5, x: "60%", y: "48%", size: 64 },
  { moodIdx: 6, x: "75%", y: "66%", size: 58 },
  { moodIdx: 7, x: "32%", y: "66%", size: 66 },
  { moodIdx: 8, x: "12%", y: "78%", size: 58 },
  { moodIdx: 9, x: "48%", y: "80%", size: 58 },
  { moodIdx: 10, x: "72%", y: "82%", size: 52 },
  { moodIdx: 11, x: "40%", y: "14%", size: 54 },
];

const TYPED_SENTENCE = "Today was quieter than I expected.";

const VOICE_BARS = [
  24, 40, 66, 48, 86, 98, 70, 44, 80, 94, 56, 36, 74, 96, 78, 50, 88, 60, 38,
  68, 44, 28,
];

const TIMELINE_DOTS = [
  { cx: 52, cy: 64, color: "#C89B61", r: 9 },
  { cx: 120, cy: 108, color: "#92977B", r: 10 },
  { cx: 204, cy: 138, color: "#C18A86", r: 9 },
  { cx: 170, cy: 196, color: "#B79565", r: 8.5 },
  { cx: 88, cy: 238, color: "#A49A8F", r: 9.5 },
  { cx: 146, cy: 288, color: "#B98265", r: 9 },
  { cx: 236, cy: 318, color: "#92977B", r: 11 },
  { cx: 204, cy: 368, color: "#C89B61", r: 9 },
];

function TypedPaperMoment({
  activated,
  reducedMotion,
}: {
  activated: boolean;
  reducedMotion: boolean;
}) {
  const [typedCount, setTypedCount] = useState(
    reducedMotion ? TYPED_SENTENCE.length : 0
  );

  useEffect(() => {
    if (reducedMotion || !activated) return;

    let idx = 0;
    const interval = window.setInterval(() => {
      idx += 1;
      setTypedCount(idx);
      if (idx >= TYPED_SENTENCE.length) {
        window.clearInterval(interval);
      }
    }, 42);

    return () => window.clearInterval(interval);
  }, [activated, reducedMotion]);

  const text = reducedMotion
    ? TYPED_SENTENCE
    : TYPED_SENTENCE.slice(0, typedCount);

  return (
    <div className="relative w-full max-w-[380px] h-[172px] md:h-[300px] mx-auto flex items-center justify-center">
      <motion.div
        aria-hidden="true"
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, rotate: -6, y: 12 }}
        animate={
          activated || reducedMotion
            ? { opacity: 1, rotate: -3, y: 8 }
            : { opacity: 0.4, rotate: -6, y: 12 }
        }
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-2 md:inset-3 rounded-[20px] md:rounded-[24px] bg-[var(--clay)]/65 dark:bg-[#49372F]/75 border border-[var(--border)]"
      />
      <motion.div
        aria-hidden="true"
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, rotate: 5, y: 8 }}
        animate={
          activated || reducedMotion
            ? { opacity: 1, rotate: 2, y: 4 }
            : { opacity: 0.5, rotate: 5, y: 8 }
        }
        transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-2 md:inset-3 rounded-[20px] md:rounded-[24px] bg-[var(--bg)] border border-[var(--border)]"
      />

      <div className="relative w-full h-full rounded-[20px] md:rounded-[24px] bg-[var(--surface)] border border-[var(--border)] p-5 md:p-9 flex flex-col justify-between shadow-[0_14px_36px_-20px_rgba(73,55,47,0.22)]">
        <div className="w-8 md:w-10 h-[2px] bg-[var(--primary)] rounded-full" />

        <p className="font-serif-display text-[19px] md:text-[26px] leading-[1.35] text-[var(--text)] my-auto">
          {text}
          <span
            aria-hidden="true"
            className="inline-block w-[2px] h-[19px] md:h-[24px] bg-[var(--primary)] align-middle ml-1 animate-pulse"
          />
        </p>

        <div className="space-y-2 md:space-y-2.5" aria-hidden="true">
          <div className="h-[2px] w-4/5 rounded-full bg-[var(--border)]" />
          <div className="h-[2px] w-3/5 rounded-full bg-[var(--border)]/70" />
        </div>
      </div>
    </div>
  );
}

const MOMENTS: MomentStep[] = [
  {
    number: "01 / 04",
    eyebrow: "PICK A MOOD",
    title: "Start with how you feel.",
    body: "Twelve moods, from happy to numb. One tap, and add a note if you want to. No pressure to explain.",
    cardClass: "bg-[var(--surface)] border-[var(--border)]",
    counterClass: "text-[var(--text-aa-muted)]",
    eyebrowClass: "text-[var(--primary)]",
    titleClass: "text-[var(--text)]",
    bodyClass: "text-[var(--text-2)]",
    renderIllustration: (activated, isVisible, reducedMotion) => (
      <div className="relative w-full max-w-[380px] h-[176px] md:h-[320px] mx-auto flex items-center justify-center">
        <div className="relative w-[340px] md:w-full h-[290px] md:h-full scale-[0.58] md:scale-100 origin-center shrink-0">
          {FLOATING_CIRCLES.map((item, idx) => {
            const mood = MOODS[item.moodIdx];
            return (
              <motion.div
                key={mood.id}
                initial={
                  reducedMotion
                    ? { opacity: 0.9, scale: 1 }
                    : { opacity: 0, scale: 0.8 }
                }
                animate={
                  activated || reducedMotion
                    ? {
                        opacity: item.featured ? 0.98 : 0.84,
                        scale: item.featured ? 1.06 : 1,
                      }
                    : { opacity: 0, scale: 0.8 }
                }
                transition={{
                  duration: 0.6,
                  delay: reducedMotion ? 0 : idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`absolute rounded-full flex items-center justify-center text-center px-1.5 ${
                  !reducedMotion
                    ? item.featured
                      ? "animate-orb-1"
                      : idx % 2 === 0
                      ? "animate-orb-2"
                      : "animate-orb-3"
                    : ""
                }`}
                style={{
                  left: item.x,
                  top: item.y,
                  width: item.size,
                  height: item.size,
                  backgroundColor: mood.color,
                  color: mood.textOnFill,
                  animationPlayState: isVisible ? "running" : "paused",
                  boxShadow: item.featured
                    ? `0 0 32px 6px ${mood.color}55`
                    : "none",
                }}
              >
                <span
                  className={`${
                    item.featured
                      ? "text-[13px] font-semibold"
                      : "text-[11px] font-medium"
                  } leading-none`}
                >
                  {mood.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    ),
  },
  {
    number: "02 / 04",
    eyebrow: "WRITE IT",
    title: "Or write the whole thing out.",
    body: "A private diary for the long version. Add photos, videos and documents so a memory holds more than words.",
    cardClass: "bg-[var(--surface-subtle)] border-[var(--border)]",
    counterClass: "text-[var(--text-aa-muted)]",
    eyebrowClass: "text-[var(--primary)]",
    titleClass: "text-[var(--text)]",
    bodyClass: "text-[var(--text-2)]",
    renderIllustration: (activated, _isVisible, reducedMotion) => (
      <TypedPaperMoment activated={activated} reducedMotion={reducedMotion} />
    ),
  },
  {
    number: "03 / 04",
    eyebrow: "SAY IT",
    title: "Typing is tiring. Talk instead.",
    body: "Record a voice diary, play it back, keep it with the entry.",
    cardClass:
      "bg-[#D8B9A8] dark:bg-[#4A372F] border-[#C6A492] dark:border-[#624B41]",
    counterClass: "text-[#49372F] dark:text-[#D8B9A8]",
    eyebrowClass: "text-[#49372F] dark:text-[#D8B9A8]",
    titleClass: "text-[#2D211D] dark:text-[#F5EDE5]",
    bodyClass: "text-[#3E302B] dark:text-[#E5D5CA]",
    renderIllustration: (activated, isVisible, reducedMotion) => (
      <div className="w-full max-w-[380px] h-[170px] md:h-[280px] mx-auto rounded-[24px] md:rounded-[28px] bg-[#49372F] border border-[#5E473D] px-6 md:px-8 flex flex-col items-center justify-center">
        <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mb-5 md:mb-8">
          <span
            aria-hidden="true"
            className={`absolute inset-0 rounded-full border border-[#C58A82]/55 ${
              activated && isVisible && !reducedMotion ? "animate-ping" : ""
            }`}
            style={{ animationDuration: "2.2s" }}
          />
          <span
            aria-hidden="true"
            className="absolute inset-2 rounded-full bg-[#C58A82]/20"
          />
          <span
            aria-hidden="true"
            className="w-3.5 h-3.5 md:w-4 md:h-4 rounded-full bg-[#C58A82]"
            style={{
              animation:
                activated && isVisible && !reducedMotion
                  ? "pulse-dot 2s ease-in-out infinite"
                  : "none",
            }}
          />
        </div>

        <div
          className="w-full h-14 md:h-20 flex items-center justify-center gap-[4px] md:gap-[5px]"
          aria-hidden="true"
        >
          {VOICE_BARS.map((h, i) => (
            <span
              key={i}
              className="w-[3.5px] md:w-[4px] rounded-full bg-[#C58A82]"
              style={{
                height: `${h}%`,
                opacity: i % 3 === 0 ? 0.95 : 0.65,
                transformOrigin: "center",
                animation:
                  activated && isVisible && !reducedMotion
                    ? `wave-bar ${1.05 + (i % 5) * 0.16}s ease-in-out ${(i % 4) * 0.12}s infinite`
                    : "none",
              }}
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    number: "04 / 04",
    eyebrow: "LOOK BACK",
    title: "See how your days have felt.",
    body: "Browse by calendar, search your entries and filter by mood.",
    cardClass: "bg-[#49372F] border-[#5E473D]",
    counterClass: "text-[#D8B9A8]",
    eyebrowClass: "text-[#D8B9A8]",
    titleClass: "text-[#F5EDE5]",
    bodyClass: "text-[#D8B9A8]",
    renderIllustration: (activated, _isVisible, reducedMotion) => (
      <div className="w-full max-w-[360px] h-[176px] md:h-[320px] mx-auto flex items-center justify-center">
        <svg
          viewBox="0 0 300 410"
          className="w-full h-full overflow-visible"
          aria-hidden="true"
        >
          <motion.path
            d="M 52 64 C 122 98, 214 114, 204 138 C 194 166, 108 206, 88 238 C 68 270, 244 294, 236 318 C 228 346, 212 362, 204 368"
            fill="none"
            stroke="#C58A82"
            strokeWidth="2.2"
            strokeOpacity="0.72"
            strokeLinecap="round"
            initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={
              activated || reducedMotion
                ? { pathLength: 1 }
                : { pathLength: 0 }
            }
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          />
          {TIMELINE_DOTS.map((dot, idx) => (
            <motion.g
              key={idx}
              initial={
                reducedMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.5 }
              }
              animate={
                activated || reducedMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.5 }
              }
              transition={{
                duration: 0.45,
                delay: reducedMotion ? 0 : 0.15 + idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: `${dot.cx}px ${dot.cy}px` }}
            >
              <circle
                cx={dot.cx}
                cy={dot.cy}
                r={dot.r + 5}
                fill={dot.color}
                fillOpacity="0.2"
              />
              <circle cx={dot.cx} cy={dot.cy} r={dot.r} fill={dot.color} />
            </motion.g>
          ))}
        </svg>
      </div>
    ),
  },
];

function MomentStackCard({
  step,
  index,
  total,
  scrollYProgress,
  reducedMotion,
}: {
  step: MomentStep;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const activated = useInView(cardRef, { once: true, amount: 0.55 });
  const isVisible = useInView(cardRef, { amount: 0.05 });

  const stepStart = index / Math.max(1, total - 1);
  const targetScale =
    index === total - 1 ? 1 : 0.94 + index * (0.04 / Math.max(1, total - 2));
  const targetOpacity =
    index === total - 1 ? 1 : 0.8 + index * (0.14 / Math.max(1, total - 2));
  const targetIllusOpacity = index === total - 1 ? 1 : 0.45;

  const scale = useTransform(
    scrollYProgress,
    [stepStart, 1],
    [1, targetScale],
    { ease: EDITORIAL_EASE }
  );
  const opacity = useTransform(
    scrollYProgress,
    [stepStart, 1],
    [1, targetOpacity],
    { ease: EDITORIAL_EASE }
  );
  const illusOpacity = useTransform(
    scrollYProgress,
    [stepStart, Math.min(1, stepStart + 0.38)],
    [1, targetIllusOpacity],
    { ease: EDITORIAL_EASE }
  );

  return (
    <div
      ref={cardRef}
      className={reducedMotion ? "" : "sticky story-sticky-card"}
      style={
        reducedMotion
          ? undefined
          : ({
              "--card-idx": index,
              zIndex: index + 1,
            } as React.CSSProperties)
      }
    >
      <motion.article
        style={
          reducedMotion
            ? undefined
            : {
                scale,
                opacity,
                transformOrigin: "top center",
                willChange: isVisible ? "transform, opacity" : "auto",
              }
        }
        initial={reducedMotion ? { opacity: 0 } : undefined}
        whileInView={reducedMotion ? { opacity: 1 } : undefined}
        viewport={reducedMotion ? { once: true, amount: 0.2 } : undefined}
        transition={
          reducedMotion
            ? { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
            : undefined
        }
        className={`w-full rounded-[32px] border p-5 md:p-12 lg:p-14 max-h-[min(500px,calc(100svh-114px))] md:max-h-none lg:h-[78vh] lg:min-h-[540px] lg:max-h-[760px] overflow-hidden flex flex-col justify-between shadow-[var(--shadow-soft)] theme-surface ${step.cardClass}`}
      >
        {/* Top-left counter */}
        <div className="flex items-center justify-between shrink-0">
          <span
            className={`text-[13px] font-semibold tracking-[0.14em] tabular-nums ${step.counterClass}`}
          >
            {step.number}
          </span>
        </div>

        {/* Two-column at >= 768px (tablet & desktop) / stacked under 768px */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 lg:gap-10 items-center my-auto py-2 md:py-4">
          <div className="md:col-span-6">
            <Reveal variant="headline">
              <p className={`eyebrow ${step.eyebrowClass}`}>{step.eyebrow}</p>
              <h3
                className={`font-serif-display font-medium tracking-[-0.02em] leading-[1.08] text-[26px] md:text-[34px] lg:text-[48px] mt-2 md:mt-3 ${step.titleClass}`}
              >
                {step.title}
              </h3>
            </Reveal>
            <Reveal variant="body">
              <p
                className={`text-[16px] md:text-[18px] leading-[1.55] md:leading-[1.6] mt-2.5 md:mt-4 max-w-[44ch] ${step.bodyClass}`}
              >
                {step.body}
              </p>
            </Reveal>
          </div>

          <motion.div
            style={reducedMotion ? undefined : { opacity: illusOpacity }}
            className="md:col-span-6 flex items-center justify-center max-h-[180px] md:max-h-none"
          >
            {step.renderIllustration(activated, isVisible, reducedMotion)}
          </motion.div>
        </div>
      </motion.article>
    </div>
  );
}

export function PinnedStorySection() {
  const stackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start 120px", "end end"],
  });

  return (
    <section
      id="story"
      data-mood="sage"
      data-mood-key="how-it-feels"
      aria-labelledby="how-it-feels-heading"
      className="bg-[var(--surface)] section-pad theme-surface"
    >
      <div className="container-editorial relative z-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 mb-12 md:mb-16">
          <div className="lg:col-span-8">
            <Reveal variant="headline">
              <p className="eyebrow text-[var(--text-aa-muted)]">
                HOW IT FEELS
              </p>
              <h2
                id="how-it-feels-heading"
                className="h2-editorial text-[var(--text)] mt-4"
              >
                Four small moments,{" "}
                <span className="italic text-[var(--primary)]">
                  one private diary.
                </span>
              </h2>
            </Reveal>
          </div>
        </div>

        {/* Stacking Deck */}
        <div
          ref={stackRef}
          className="relative flex flex-col gap-8 sm:gap-12 lg:gap-20"
        >
          {MOMENTS.map((step, index) => (
            <MomentStackCard
              key={step.number}
              step={step}
              index={index}
              total={MOMENTS.length}
              scrollYProgress={scrollYProgress}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
