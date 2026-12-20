"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MOODS, MoodItem } from "@/lib/moods";
import { Reveal } from "../Reveal";

export function TryMoodSection() {
  const [selected, setSelected] = useState<MoodItem>(MOODS[3]); // Default subtle selection or null? Let's start unselected or selectable; spec says "On click: (1) the clicked chip fills... (3) a message card below fades in"

  const [clickedId, setClickedId] = useState<string | null>(null);
  const activeMood =
    MOODS.find((m) => m.id === clickedId) ?? null;

  const accentColor = activeMood ? activeMood.color : "var(--primary)";

  const handleSelect = (mood: MoodItem) => {
    setSelected(mood);
    setClickedId(mood.id);
    window.dispatchEvent(
      new CustomEvent("moodflow:try-mood", { detail: { moodId: mood.id } })
    );
  };

  return (
    <section
      aria-labelledby="try-mood-heading"
      data-mood="honey"
      data-mood-key="try-mood"
      className="relative bg-[var(--bg)] section-pad overflow-hidden theme-surface"
    >
      {/* Subtle reactive section accent orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[360px] md:w-[460px] h-[360px] md:h-[460px] rounded-full blur-[38px] md:blur-[95px]"
          style={{
            backgroundColor: activeMood ? activeMood.color : "#D8B9A8",
            opacity: activeMood ? 0.24 : 0.14,
            transition:
              "background-color 600ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms ease",
          }}
        />
      </div>

      <div className="container-editorial relative z-10">
        <div className="max-w-[880px] mx-auto text-center">
          <Reveal variant="headline">
            <p className="eyebrow text-[var(--text-aa-muted)]">TRY IT</p>

            <h2
              id="try-mood-heading"
              className="h2-editorial text-[var(--text)] mt-4"
            >
              How are you,{" "}
              <span
                className="italic relative inline-block"
                style={{
                  textDecoration: "underline",
                  textDecorationColor: accentColor,
                  textDecorationThickness: "2px",
                  textUnderlineOffset: "8px",
                  transition: "text-decoration-color 600ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                really?
              </span>
            </h2>
          </Reveal>

          <Reveal variant="body">
            <p className="body-l text-[var(--text-2)] mt-4">
              Tap one. See how MoodFlow meets you there.
            </p>
          </Reveal>

          {/* 12 mood chips wrapped in 2 clean rows */}
          <div
            role="group"
            aria-label="Choose a mood to preview"
            className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3"
          >
            {MOODS.map((mood, idx) => {
              const isSelected = activeMood?.id === mood.id;
              return (
                <Reveal
                  key={mood.id}
                  variant="item"
                  staggerIndex={idx}
                  mobileDelayCap={0.3}
                >
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelect(mood)}
                    className="w-full h-[56px] rounded-[20px] px-4 inline-flex items-center justify-center gap-2.5 text-[15px] font-medium border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 cursor-pointer"
                    style={{
                      backgroundColor: isSelected
                        ? mood.color
                        : "var(--surface)",
                      borderColor: isSelected ? mood.color : "var(--border)",
                      color: isSelected ? mood.textOnFill : "var(--text)",
                      boxShadow: isSelected
                        ? "0 12px 30px -12px rgba(73, 55, 47, 0.25)"
                        : "none",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-2.5 rounded-full shrink-0 transition-transform duration-300"
                      style={{
                        backgroundColor: isSelected
                          ? mood.textOnFill
                          : mood.color,
                        opacity: isSelected ? 0.55 : 1,
                      }}
                    />
                    <span>{mood.label}</span>
                  </button>
                </Reveal>
              );
            })}
          </div>

          {/* Gentle message card */}
          <Reveal variant="body">
            <div className="mt-8 min-h-[112px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {activeMood ? (
                <motion.div
                  key={activeMood.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full max-w-[560px] rounded-[20px] bg-[var(--surface)] border px-7 py-6 text-left flex items-center gap-5"
                  style={{
                    borderColor: activeMood.color,
                    transition: "border-color 600ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="w-3.5 h-3.5 rounded-full shrink-0"
                    style={{ backgroundColor: activeMood.color }}
                  />
                  <div>
                    <p className="text-[12px] uppercase tracking-[0.12em] font-semibold text-[var(--text-aa-muted)]">
                      {activeMood.label}
                    </p>
                    <p className="font-serif-display text-[22px] sm:text-[24px] text-[var(--text)] mt-1 leading-[1.3]">
                      {activeMood.promptLine}
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full max-w-[560px] rounded-[20px] border border-dashed border-[var(--border)] px-7 py-6 text-center"
                >
                  <p className="text-[16px] text-[var(--text-aa-muted)]">
                    Pick any mood above — even{" "}
                    <button
                      type="button"
                      onClick={() => handleSelect(selected)}
                      className="underline underline-offset-4 text-[var(--text)] hover:text-[var(--primary)] min-h-[44px] inline-flex items-center cursor-pointer"
                    >
                      {selected.label.toLowerCase()}
                    </button>{" "}
                    — to see how an entry begins.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
            </div>

            <p className="mt-5 text-[13px] text-[var(--text-aa-muted)]">
              This is a preview of the idea, not a diagnosis.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
