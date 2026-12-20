import React from "react";
import { Reveal } from "../Reveal";

const AUDIENCES = [
  {
    title: "For the ones who journal.",
    body: "Keep a diary on your phone that's actually private.",
    offsetClass: "lg:translate-y-0",
  },
  {
    title: "For the ones who can't find the words.",
    body: "A mood or a voice note can say enough.",
    offsetClass: "lg:translate-y-[64px]",
  },
  {
    title: "For the people who stay close.",
    body: "Partners, friends and family who'd rather understand than interrogate.",
    offsetClass: "lg:translate-y-[32px]",
  },
];

export function WhoItsForSection() {
  return (
    <section
      aria-labelledby="audience-heading"
      data-mood="gold"
      data-mood-key="who-its-for"
      className="bg-[var(--surface)] section-pad theme-surface"
    >
      <div className="container-editorial relative z-10">
        <h2 id="audience-heading" className="sr-only">
          Who MoodFlow is for
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 lg:pb-16">
          {AUDIENCES.map((item, idx) => (
            <div
              key={item.title}
              className={`lg:col-span-4 ${item.offsetClass}`}
            >
              <Reveal variant="item" staggerIndex={idx}>
                <div className="w-12 h-[2px] bg-[var(--primary)] mb-6" />
                <p className="font-serif-display text-[28px] sm:text-[32px] leading-[1.16] text-[var(--text)]">
                  {item.title}
                </p>
                <p className="mt-4 text-[17px] leading-[1.65] text-[var(--text-2)] max-w-[36ch]">
                  {item.body}
                </p>
              </Reveal>
            </div>
          ))}
        </div>

        <Reveal variant="body">
          <p className="mt-14 lg:mt-16 pt-6 border-t border-[var(--border)] text-[14px] text-[var(--text-aa-muted)] max-w-[62ch]">
            MoodFlow is a personal expression tool. It is not a medical or
            mental-health treatment app.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
