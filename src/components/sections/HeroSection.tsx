"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { MoodOrbs } from "../MoodOrbs";
import { PhoneMockup } from "../PhoneMockup";
import { MagneticButton } from "../MagneticButton";
import { WaitlistForm } from "../WaitlistForm";
import { Reveal } from "../Reveal";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const LINE_1 = ["Your", "feelings."];
const LINE_2 = ["Your", "memories."];
const LINE_3_PLAIN = ["Your"];
const LINE_3_ITALIC = ["private", "space."];

export function HeroSection() {
  const phoneWrapRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [heroReady, setHeroReady] = useState(true);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (
      !reducedMotion &&
      document.documentElement.hasAttribute("data-mf-first-visit") &&
      !document.documentElement.hasAttribute("data-mf-loader-fading")
    ) {
      const holdTimer = window.setTimeout(() => setHeroReady(false), 0);
      const onFade = () => setHeroReady(true);
      const fallbackTimer = window.setTimeout(() => setHeroReady(true), 4000);

      window.addEventListener("moodflow:loader-fade", onFade);
      window.addEventListener("moodflow:loader-done", onFade);

      return () => {
        window.clearTimeout(holdTimer);
        window.clearTimeout(fallbackTimer);
        window.removeEventListener("moodflow:loader-fade", onFade);
        window.removeEventListener("moodflow:loader-done", onFade);
      };
    }
  }, [reducedMotion]);

  const handlePhoneMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = phoneWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.max(-8, Math.min(8, -ny * 14)),
      ry: Math.max(-8, Math.min(8, nx * 14)),
    });
  };

  const handlePhoneLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const scrollToStory = () => {
    const target = document.getElementById("story");
    if (!target) return;
    const lenis = (
      window as unknown as {
        __moodflowLenis?: {
          scrollTo: (el: HTMLElement, opts?: { offset?: number }) => void;
        };
      }
    ).__moodflowLenis;
    if (lenis) {
      lenis.scrollTo(target, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  let wordIndex = 0;
  const renderWord = (
    word: string,
    extraClass = "",
    isLastInLine = false
  ) => {
    const idx = wordIndex++;
    if (reducedMotion) {
      return (
        <span key={`${word}-${idx}`} className={extraClass}>
          {word}
          {!isLastInLine ? " " : ""}
        </span>
      );
    }
    return (
      <motion.span
        key={`${word}-${idx}`}
        initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
        animate={
          heroReady
            ? { opacity: 1, y: 0, filter: "blur(0px)" }
            : { opacity: 0, y: 24, filter: "blur(6px)" }
        }
        transition={{
          duration: 0.7,
          delay: heroReady ? 0.08 + idx * 0.07 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`inline-block ${extraClass}`}
      >
        {word}
        {!isLastInLine ? "\u00A0" : ""}
      </motion.span>
    );
  };

  return (
    <section
      id="hero"
      data-mood="rose"
      data-mood-key="hero"
      className="relative md:min-h-screen bg-[var(--bg)] pt-[88px] pb-12 md:pt-[116px] md:pb-24 flex items-center overflow-hidden theme-surface"
    >
      <MoodOrbs />

      <div className="container-editorial relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 md:gap-12 lg:gap-6 items-center">
          {/* Left cols 1-7: Editorial copy + shared waitlist form */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="inline-flex items-center gap-2.5 mb-4 md:mb-6">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[var(--secondary)] animate-pulse-dot"
              />
              <span className="eyebrow text-[var(--text-aa-muted)]">
                COMING SOON TO ANDROID
              </span>
            </div>

            <h1 className="h1-editorial text-[var(--text)]">
              <span className="block">
                {LINE_1.map((w, i) =>
                  renderWord(w, "", i === LINE_1.length - 1)
                )}
              </span>
              <span className="block">
                {LINE_2.map((w, i) =>
                  renderWord(w, "", i === LINE_2.length - 1)
                )}
              </span>
              <span className="block">
                {LINE_3_PLAIN.map((w) => renderWord(w, "", false))}
                {LINE_3_ITALIC.map((w, i) =>
                  renderWord(
                    w,
                    "italic text-[var(--primary)]",
                    i === LINE_3_ITALIC.length - 1
                  )
                )}
              </span>
            </h1>

            <Reveal variant="body" className="w-full">
              <p className="body-l text-[var(--text-2)] max-w-[520px] mt-5 md:mt-7">
                A private diary and mood journal for the things that are hard to
                explain. Write it, say it, or just pick a mood, and share only
                what you choose, with the people you trust.
              </p>

              {/* Shared WaitlistForm in hero */}
              <div className="w-full max-w-[490px] mt-6 md:mt-8">
                <WaitlistForm source="hero" variant="compact" />
              </div>

              <div className="mt-2.5 md:mt-3 flex flex-wrap items-center gap-3 md:gap-4">
                <MagneticButton
                  variant="secondary"
                  showArrow
                  onClick={scrollToStory}
                  className="!h-[46px] !px-5 !text-[14px]"
                >
                  See how it works
                </MagneticButton>
                <span className="text-[13px] text-[var(--text-aa-muted)]">
                  One email when we launch. Nothing else.
                </span>
              </div>

              <p className="mt-3 md:mt-4 text-[13px] text-[var(--text-aa-muted)] inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[var(--olive)]"
                />
                Google Play, coming soon
              </p>
            </Reveal>
          </div>

          {/* Right cols 8-12: Floating Android phone with abstract mood field */}
          <div
            ref={phoneWrapRef}
            onPointerMove={handlePhoneMove}
            onPointerLeave={handlePhoneLeave}
            className="lg:col-span-5 flex flex-col items-center lg:items-end"
            style={{ perspective: "1100px" }}
          >
            <Reveal variant="media" className="flex flex-col items-center">
              <div
                className="hero-phone-float"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transition:
                    "transform 400ms cubic-bezier(0.22, 1, 0.36, 1)",
                  transformStyle: "preserve-3d",
                }}
              >
                {/* TODO: Pass screenshotSrc="/screenshots/hero.png" once final Android UI screenshots are ready */}
                <PhoneMockup activeScreen="hero-field" />
              </div>
              <p className="mt-3 md:mt-5 text-[13px] text-[var(--text-2)] text-center max-w-[280px]">
                Design preview. The final app experience will look a little
                different.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Bottom-left scroll cue */}
        <div
          className="hidden md:flex items-center gap-3 mt-12 lg:mt-14"
          aria-hidden="true"
        >
          <div className="w-[1px] h-10 bg-[var(--border)] relative overflow-hidden">
            <div className="w-full h-full bg-[var(--primary)] animate-scroll-line" />
          </div>
          <span className="text-[12px] tracking-[0.14em] uppercase text-[var(--text-aa-muted)] font-medium">
            Scroll
          </span>
        </div>
      </div>
    </section>
  );
}
