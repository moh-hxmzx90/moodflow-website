"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { MOODS } from "@/lib/moods";
import { MoodFlowLogo } from "./Icons";
import { AppScreenshot } from "./AppScreenshot";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

export type PhoneScreenKey =
  | "hero-field"
  | "moods"
  | "diary"
  | "voice"
  | "calendar";

interface PhoneMockupProps {
  activeScreen?: PhoneScreenKey;
  animateWave?: boolean;
  animateCalendarDots?: boolean;
  /**
   * Optional real screenshot URL. Leave undefined to show the abstract brand visuals.
   * TODO: Pass `/screenshots/...` when real Android screens are ready.
   */
  screenshotSrc?: string;
  screenshotAlt?: string;
  className?: string;
}

const HERO_ORBS = [
  { top: "-8%", left: "-10%", size: 170, shiftOffset: 0 },
  { top: "14%", right: "-14%", size: 190, shiftOffset: 3 },
  { bottom: "8%", left: "6%", size: 160, shiftOffset: 6 },
  { bottom: "-10%", right: "10%", size: 150, shiftOffset: 9 },
];

const HERO_PALETTE = [
  "#C89B61", // honey
  "#C18A86", // dusty rose
  "#92977B", // olive
  "#D8B9A8", // clay
  "#B79565", // grateful
  "#A78380", // sad/mauve
  "#B98265", // anxious
  "#C89B61",
  "#92977B",
  "#C18A86",
  "#D8B9A8",
  "#B79565",
];

const FLOATING_CIRCLES = [
  { moodIdx: 0, x: "14%", y: "14%", size: 58 },
  { moodIdx: 1, x: "56%", y: "10%", size: 52 },
  { moodIdx: 2, x: "70%", y: "26%", size: 56 },
  { moodIdx: 3, x: "26%", y: "34%", size: 78, featured: true },
  { moodIdx: 4, x: "10%", y: "54%", size: 54 },
  { moodIdx: 5, x: "58%", y: "48%", size: 56 },
  { moodIdx: 6, x: "74%", y: "64%", size: 50 },
  { moodIdx: 7, x: "32%", y: "65%", size: 58 },
  { moodIdx: 8, x: "14%", y: "79%", size: 52 },
  { moodIdx: 9, x: "46%", y: "83%", size: 50 },
  { moodIdx: 10, x: "72%", y: "82%", size: 48 },
  { moodIdx: 11, x: "42%", y: "20%", size: 46 },
];

const TYPED_SENTENCE = "Today was quieter than I expected.";

const VOICE_BARS = [
  22, 38, 62, 46, 84, 96, 68, 42, 78, 92, 54, 34, 72, 95, 76, 48, 86, 58, 36,
  64, 42, 26,
];

const TIMELINE_DOTS = [
  { cx: 58, cy: 78, color: "#C89B61", r: 7 },
  { cx: 116, cy: 116, color: "#92977B", r: 8 },
  { cx: 186, cy: 152, color: "#C18A86", r: 7 },
  { cx: 148, cy: 204, color: "#B79565", r: 6.5 },
  { cx: 80, cy: 248, color: "#A49A8F", r: 7.5 },
  { cx: 122, cy: 298, color: "#B98265", r: 7 },
  { cx: 192, cy: 338, color: "#92977B", r: 8.5 },
  { cx: 162, cy: 392, color: "#C89B61", r: 7 },
  { cx: 98, cy: 432, color: "#A78380", r: 6.5 },
];

export function PhoneMockup({
  activeScreen = "hero-field",
  animateWave = false,
  animateCalendarDots = false,
  screenshotSrc,
  screenshotAlt = "MoodFlow Android app screen",
  className = "",
}: PhoneMockupProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const inView = useInView(frameRef, { amount: 0.05 });
  const reducedMotion = usePrefersReducedMotion();
  const [paletteTick, setPaletteTick] = useState(0);
  const [typedCount, setTypedCount] = useState(TYPED_SENTENCE.length);

  // Shift Hero mood-field colors softly every 6 seconds only while in view
  useEffect(() => {
    if (reducedMotion || !inView || activeScreen !== "hero-field") return;
    const id = window.setInterval(() => {
      setPaletteTick((t) => (t + 1) % HERO_PALETTE.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [activeScreen, inView, reducedMotion]);

  useEffect(() => {
    if (activeScreen !== "diary" || reducedMotion) return;

    let idx = 0;
    const startTimer = window.setTimeout(() => {
      setTypedCount(0);
    }, 0);

    const interval = window.setInterval(() => {
      idx += 1;
      setTypedCount(idx);
      if (idx >= TYPED_SENTENCE.length) {
        window.clearInterval(interval);
      }
    }, 48);

    return () => {
      window.clearTimeout(startTimer);
      window.clearInterval(interval);
    };
  }, [activeScreen, reducedMotion]);

  const displayedSentence = reducedMotion
    ? TYPED_SENTENCE
    : TYPED_SENTENCE.slice(0, typedCount);

  const mobileTopColor = HERO_PALETTE[paletteTick % HERO_PALETTE.length];
  const mobileBottomColor =
    HERO_PALETTE[(paletteTick + 4) % HERO_PALETTE.length];

  return (
    <div
      ref={frameRef}
      className={`relative mx-auto w-[232px] md:w-[308px] aspect-[9/18.6] rounded-[36px] md:rounded-[44px] p-[7px] md:p-[9px] bg-[#49372F] dark:bg-[#3A2B25] select-none ${className}`}
      style={{
        boxShadow: "var(--shadow-soft)",
        border: "1px solid rgba(216, 185, 168, 0.25)",
      }}
      aria-label="MoodFlow brand experience preview"
    >
      <div className="relative w-full h-full rounded-[30px] md:rounded-[36px] overflow-hidden bg-[var(--surface)] border border-[var(--border)]/60 theme-surface">
        {screenshotSrc ? (
          <AppScreenshot src={screenshotSrc} alt={screenshotAlt} />
        ) : (
          <>
            {/* 0. HERO ABSTRACT MOOD FIELD */}
            <div
              aria-hidden={activeScreen !== "hero-field"}
              className={`absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                activeScreen === "hero-field"
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
              style={{
                background:
                  "linear-gradient(165deg, var(--bg) 0%, var(--surface) 100%)",
              }}
            >
              {/* Mobile (< 768px): static/shifting radial-gradient layers with NO filter: blur */}
              <div
                aria-hidden="true"
                className="md:hidden absolute inset-0"
                style={{
                  backgroundImage: `radial-gradient(circle at 22% 20%, ${mobileTopColor}55 0%, transparent 62%), radial-gradient(circle at 80% 78%, ${mobileBottomColor}4d 0%, transparent 64%)`,
                  transition: "opacity 1200ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />

              {/* Tablet/Desktop (>= 768px): soft blurred orbs paused when off-screen */}
              <div className="hidden md:block absolute inset-0 overflow-hidden">
                {HERO_ORBS.map((orb, i) => {
                  const color =
                    HERO_PALETTE[
                      (paletteTick + orb.shiftOffset) % HERO_PALETTE.length
                    ];
                  return (
                    <div
                      key={i}
                      className={`absolute rounded-full ${
                        i % 2 === 0 ? "animate-orb-1" : "animate-orb-2"
                      }`}
                      style={{
                        width: orb.size,
                        height: orb.size,
                        top: orb.top,
                        left: orb.left,
                        right: orb.right,
                        bottom: orb.bottom,
                        backgroundColor: color,
                        opacity: 0.48,
                        filter: "blur(38px)",
                        animationPlayState: inView ? "running" : "paused",
                        transition:
                          "background-color 2200ms cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    />
                  );
                })}
              </div>

              {/* Centered logo mark + Lora prompt */}
              <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6 md:px-8 text-center">
                <MoodFlowLogo
                  width={56}
                  height={30}
                  className="text-[var(--primary)] mb-4 md:mb-5 w-[44px] md:w-[56px] h-auto"
                  ariaLabel="MoodFlow mark"
                />
                <p className="font-serif-display text-[19px] md:text-[23px] leading-[1.25] text-[var(--text)]">
                  How are you,{" "}
                  <span className="italic text-[var(--primary)]">really?</span>
                </p>
              </div>
            </div>

            {/* 1. STEP 1 ("PICK A MOOD"): 12 FLOATING MOOD CIRCLES */}
            <div
              aria-hidden={activeScreen !== "moods"}
              className={`absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                activeScreen === "moods"
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
              style={{
                background:
                  "linear-gradient(175deg, var(--surface) 0%, var(--bg) 100%)",
              }}
            >
              <div className="relative w-full h-full">
                {FLOATING_CIRCLES.map((item, idx) => {
                  const mood = MOODS[item.moodIdx];
                  return (
                    <div
                      key={mood.id}
                      className={`absolute rounded-full flex items-center justify-center text-center px-1.5 ${
                        item.featured
                          ? "animate-orb-1"
                          : idx % 2 === 0
                          ? "animate-orb-2"
                          : "animate-orb-3"
                      }`}
                      style={{
                        left: item.x,
                        top: item.y,
                        width: item.size,
                        height: item.size,
                        backgroundColor: mood.color,
                        color: mood.textOnFill,
                        opacity: item.featured ? 0.96 : 0.78,
                        animationPlayState: inView ? "running" : "paused",
                        boxShadow: item.featured
                          ? `0 0 28px 6px ${mood.color}66`
                          : "none",
                        transform: item.featured ? "scale(1.06)" : "scale(1)",
                        transition:
                          "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    >
                      <span
                        className={`${
                          item.featured
                            ? "text-[12px] font-semibold"
                            : "text-[10px] font-medium"
                        } leading-none`}
                      >
                        {mood.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. STEP 2 ("WRITE IT") */}
            <div
              aria-hidden={activeScreen !== "diary"}
              className={`absolute inset-0 bg-[var(--bg)] flex items-center justify-center p-6 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                activeScreen === "diary"
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <div className="relative w-full h-[78%]">
                <div
                  className="absolute inset-0 rounded-[22px] bg-[var(--clay)]/55 border border-[var(--border)] -rotate-3 translate-y-2 translate-x-1"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 rounded-[22px] bg-[var(--surface-subtle)] border border-[var(--border)] rotate-2 translate-y-1"
                  aria-hidden="true"
                />
                <div className="relative w-full h-full rounded-[22px] bg-[var(--surface)] border border-[var(--border)] p-6 flex flex-col justify-between shadow-[0_12px_32px_-20px_rgba(73,55,47,0.22)]">
                  <div className="w-8 h-[2px] bg-[var(--primary)] rounded-full" />
                  <p className="font-serif-display text-[23px] leading-[1.38] text-[var(--text)] my-auto">
                    {displayedSentence}
                    <span
                      aria-hidden="true"
                      className="inline-block w-[2px] h-[22px] bg-[var(--primary)] align-middle ml-1 animate-pulse"
                    />
                  </p>
                  <div className="space-y-2.5" aria-hidden="true">
                    <div className="h-[2px] w-4/5 rounded-full bg-[var(--border)]" />
                    <div className="h-[2px] w-3/5 rounded-full bg-[var(--border)]/70" />
                  </div>
                </div>
              </div>
            </div>

            {/* 3. STEP 3 ("SAY IT") */}
            <div
              aria-hidden={activeScreen !== "voice"}
              className={`absolute inset-0 bg-[#49372F] text-[#F5EDE5] flex flex-col items-center justify-center px-6 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                activeScreen === "voice"
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <div className="relative w-16 h-16 flex items-center justify-center mb-10">
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 rounded-full border border-[#C58A82]/55 ${
                    animateWave && inView && !reducedMotion
                      ? "animate-ping"
                      : ""
                  }`}
                  style={{ animationDuration: "2s" }}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-2 rounded-full bg-[#C58A82]/20"
                />
                <span
                  aria-hidden="true"
                  className="w-4 h-4 rounded-full bg-[#C58A82]"
                  style={{
                    animation:
                      animateWave && inView && !reducedMotion
                        ? "pulse-dot 2s ease-in-out infinite"
                        : "none",
                  }}
                />
              </div>

              <div
                className="w-full h-24 flex items-center justify-center gap-[5px]"
                aria-hidden="true"
              >
                {VOICE_BARS.map((h, i) => (
                  <span
                    key={i}
                    className="w-[4px] rounded-full bg-[#C58A82]"
                    style={{
                      height: `${h}%`,
                      opacity: i % 3 === 0 ? 0.95 : 0.65,
                      transformOrigin: "center",
                      animation:
                        animateWave && inView && !reducedMotion
                          ? `wave-bar ${0.95 + (i % 5) * 0.16}s ease-in-out ${(i % 4) * 0.12}s infinite`
                          : "none",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* 4. STEP 4 ("LOOK BACK") */}
            <div
              aria-hidden={activeScreen !== "calendar"}
              className={`absolute inset-0 bg-[var(--surface)] flex items-center justify-center transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                activeScreen === "calendar"
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <svg
                viewBox="0 0 260 520"
                className="w-full h-full"
                aria-hidden="true"
              >
                <path
                  d="M 58 78 C 120 110, 200 135, 186 152 C 172 175, 100 220, 80 248 C 60 278, 198 312, 192 338 C 186 368, 120 408, 98 432"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="2"
                  strokeOpacity="0.55"
                  strokeLinecap="round"
                />
                {TIMELINE_DOTS.map((dot, idx) => (
                  <g
                    key={idx}
                    style={{
                      opacity: animateCalendarDots ? 1 : 0.2,
                      transform: animateCalendarDots
                        ? "scale(1)"
                        : "scale(0.65)",
                      transformOrigin: `${dot.cx}px ${dot.cy}px`,
                      transition: reducedMotion
                        ? "none"
                        : `opacity 450ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 90}ms, transform 450ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 90}ms`,
                    }}
                  >
                    <circle
                      cx={dot.cx}
                      cy={dot.cy}
                      r={dot.r + 4}
                      fill={dot.color}
                      fillOpacity="0.18"
                    />
                    <circle
                      cx={dot.cx}
                      cy={dot.cy}
                      r={dot.r}
                      fill={dot.color}
                    />
                  </g>
                ))}
              </svg>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
