"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "../Reveal";

const FAQ_ITEMS = [
  {
    q: "When does MoodFlow launch?",
    a: "Soon, on Google Play. Join the waitlist and we'll email you once, when it's live.",
  },
  {
    q: "Is it only for Android?",
    a: "Android first.",
  },
  {
    q: "Is my diary private?",
    a: "Entries start private. You decide if, and with whom, anything is shared.",
  },
  {
    q: "Is it end-to-end encrypted?",
    a: "Not yet. It's something we want to build, and we'll only say it's live once it's been properly verified.",
  },
  {
    q: "Is this a mental-health app?",
    a: "No. It's a personal diary and mood journal. It isn't a medical service and can't replace professional help or emergency services.",
  },
  {
    q: "Can I use it without sharing anything?",
    a: "Yes. Sharing is optional. The diary works completely on its own.",
  },
  {
    q: "What does it cost?",
    a: "We'll share pricing before launch.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      data-mood="honey"
      data-mood-key="faq"
      aria-labelledby="faq-heading"
      className="bg-[var(--surface)] section-pad theme-surface"
    >
      <div className="container-editorial relative z-10">
        <div className="max-w-[820px] mx-auto">
          <Reveal variant="headline">
            <p className="eyebrow text-[var(--text-aa-muted)]">QUESTIONS</p>
            <h2
              id="faq-heading"
              className="h2-editorial text-[var(--text)] mt-4 mb-10"
            >
              Straight answers before we{" "}
              <span className="italic text-[var(--primary)]">launch.</span>
            </h2>
          </Reveal>

          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-btn-${idx}`;

              return (
                <Reveal key={item.q} variant="item" staggerIndex={idx}>
                  <div>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggle(idx)}
                        className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
                      >
                        <span className="font-serif-display text-[21px] sm:text-[24px] text-[var(--text)] group-hover:text-[var(--primary)] transition-colors duration-200">
                          {item.q}
                        </span>

                        {/* Plus rotating into minus */}
                        <span
                          aria-hidden="true"
                          className="relative w-5 h-5 shrink-0 flex items-center justify-center text-[var(--text)]"
                        >
                          <span className="block w-4 h-[1.5px] bg-current rounded-full" />
                          <span
                            className={`absolute w-[1.5px] h-4 bg-current rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isOpen
                                ? "rotate-90 scale-y-0"
                                : "rotate-0 scale-y-100"
                            }`}
                          />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.35,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-8 text-[17px] leading-[1.65] text-[var(--text-2)] max-w-[60ch]">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
