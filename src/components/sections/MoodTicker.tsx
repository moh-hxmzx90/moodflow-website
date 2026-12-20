"use client";

import React, { useRef } from "react";
import { useInView } from "framer-motion";
import { MOODS } from "@/lib/moods";

export function MoodTicker() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.05 });

  return (
    <section
      ref={sectionRef}
      aria-label="Twelve moods supported in MoodFlow"
      className={`h-[88px] bg-[var(--surface)] border-y border-[var(--border)] flex items-center overflow-hidden marquee-wrapper theme-surface ${
        inView ? "" : "marquee-paused"
      }`}
    >
      <div className="relative z-10 animate-mood-marquee flex items-center">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1}
            className="flex items-center shrink-0"
          >
            {MOODS.map((mood) => (
              <div
                key={`${dup}-${mood.id}`}
                className="inline-flex items-center gap-2.5 px-4"
              >
                <span
                  aria-hidden="true"
                  className="w-[10px] h-[10px] rounded-full shrink-0"
                  style={{ backgroundColor: mood.color }}
                />
                <span className="text-[16px] font-medium text-[var(--text)] whitespace-nowrap">
                  {mood.label}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[var(--text-2)]/60 pl-4 select-none"
                >
                  ·
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
