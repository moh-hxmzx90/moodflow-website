"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal } from "../Reveal";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS =
  "Some days you can't explain how you feel. You don't want to post it. You don't want a long conversation either. You just want somewhere to put it down.".split(
    " "
  );

export function TheFeelingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const wordEls = wordsRef.current.filter(Boolean) as HTMLSpanElement[];
    if (!wordEls.length) return;

    if (prefersReduced) {
      gsap.set(wordEls, { opacity: 1, color: "var(--text)" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordEls,
        {
          opacity: 0.35,
          color: "var(--text-2)",
        },
        {
          opacity: 1,
          color: "var(--text)",
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            end: "bottom 58%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-mood="clay"
      data-mood-key="the-feeling"
      className="relative bg-[var(--bg)] section-pad-generous theme-surface"
    >
      <div className="container-editorial relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-start-2 lg:col-span-9">
            <p className="font-serif-display text-[28px] sm:text-[36px] lg:text-[44px] leading-[1.22] tracking-[-0.02em] font-medium">
              {STATEMENT_WORDS.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  ref={(el) => {
                    wordsRef.current[idx] = el;
                  }}
                  className="inline-block opacity-35 text-[var(--text-2)]"
                >
                  {word}
                  {idx < STATEMENT_WORDS.length - 1 ? "\u00A0" : ""}
                </span>
              ))}
            </p>

            <Reveal variant="body">
              <div className="mt-10 flex items-start gap-4 max-w-[60ch]">
                <span
                  aria-hidden="true"
                  className="w-8 h-[2px] bg-[var(--primary)] mt-[14px] shrink-0 rounded-full"
                />
                <p className="body-l text-[var(--text-2)]">
                  MoodFlow is that place. And if you want someone to know, you
                  choose who.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
