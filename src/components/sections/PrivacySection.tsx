"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { LockLineIcon } from "../Icons";
import { Reveal } from "../Reveal";

type ShareMode = "only-me" | "selected" | "mood-only";

const MODES: { id: ShareMode; label: string }[] = [
  { id: "only-me", label: "Only me" },
  { id: "selected", label: "Selected entries" },
  { id: "mood-only", label: "Mood only" },
];

export function PrivacySection() {
  const [mode, setMode] = useState<ShareMode>("only-me");

  return (
    <section
      id="privacy"
      data-mood="none"
      data-mood-key="privacy"
      aria-labelledby="privacy-heading"
      className="bg-[var(--cocoa-bg)] text-[var(--cocoa-text)] section-pad-generous theme-surface"
    >
      <div className="container-editorial relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left cols 1-6 */}
          <div className="lg:col-span-6">
            <Reveal variant="headline">
              <p className="eyebrow text-[var(--clay)]">PRIVACY, FIRST</p>
              <h2
                id="privacy-heading"
                className="h2-editorial text-[var(--cocoa-text)] mt-4"
              >
                Keep your thoughts close. Share only what you{" "}
                <span className="italic text-[var(--clay)]">choose.</span>
              </h2>
            </Reveal>
            <Reveal variant="body">
              <p className="body-l text-[var(--cocoa-text-2)] mt-6 max-w-[48ch]">
                Every entry starts private. Nothing is shared unless you decide
                it is, and you decide separately for each person.
              </p>
            </Reveal>

            <ul className="mt-10 divide-y divide-[var(--cocoa-border)] border-y border-[var(--cocoa-border)]">
              <li className="py-4">
                <Reveal
                  variant="item"
                  staggerIndex={0}
                  className="flex items-center justify-between gap-4"
                >
                  <span className="text-[17px] font-medium text-[var(--cocoa-text)]">
                    Private by default
                  </span>
                  <span className="text-[13px] text-[var(--cocoa-text-2)]">
                    Built in
                  </span>
                </Reveal>
              </li>
              <li className="py-4">
                <Reveal
                  variant="item"
                  staggerIndex={1}
                  className="flex items-center justify-between gap-4"
                >
                  <span className="text-[17px] font-medium text-[var(--cocoa-text)]">
                    You control what each person sees
                  </span>
                  <span className="text-[13px] text-[var(--cocoa-text-2)]">
                    Per person
                  </span>
                </Reveal>
              </li>
              <li className="py-4">
                <Reveal variant="item" staggerIndex={2}>
                  <div className="flex items-center gap-2.5 text-[17px] font-medium text-[var(--cocoa-text)]">
                    <LockLineIcon
                      size={17}
                      className="text-[var(--clay)] shrink-0"
                    />
                    <span>Optional app lock</span>
                  </div>
                  <p className="mt-1.5 pl-[27px] text-[16px] leading-[1.55] text-[var(--cocoa-text-2)]">
                    Protect the app with a PIN, password, pattern or fingerprint
                    where your device supports it.
                  </p>
                </Reveal>
              </li>
            </ul>
          </div>

          {/* Right cols 7-12: Generic abstract "journal entry" demo card */}
          <div className="lg:col-start-7 lg:col-span-6">
            <Reveal variant="media">
              <div className="rounded-[24px] bg-[var(--cocoa-surface)] border border-[var(--cocoa-border)] p-6 sm:p-8 shadow-[0_20px_60px_-20px_rgba(14,9,7,0.4)]">
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="text-[12px] uppercase tracking-[0.12em] font-semibold text-[var(--clay)]">
                  Who can see this?
                </span>
                <span className="inline-flex items-center gap-1.5 text-[13px] text-[var(--cocoa-text-2)]">
                  <LockLineIcon size={14} className="text-[var(--clay)]" />
                  {mode === "only-me"
                    ? "Only you"
                    : mode === "selected"
                    ? "Selected entry"
                    : "Mood only"}
                </span>
              </div>

              {/* Abstract generic journal entry blocks (placeholder shapes & mood chip, no app UI) */}
              <div className="rounded-[18px] bg-[#261B17] border border-[var(--cocoa-border)] p-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[12px] font-medium bg-[#B98265]/25 text-[#F5EDE5]">
                    <span className="w-2 h-2 rounded-full bg-[#B98265]" />
                    Anxious
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-2 w-16 rounded-full bg-[#F5EDE5]/15"
                  />
                </div>

                {/* First abstract entry block */}
                <motion.div
                  animate={{
                    opacity: mode === "mood-only" ? 0.35 : 1,
                    borderColor:
                      mode === "selected"
                        ? "rgba(216, 185, 168, 0.5)"
                        : "rgba(245, 237, 229, 0.08)",
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-[14px] border p-4 bg-[#31231E]"
                >
                  <div
                    className="space-y-2.5 transition-all duration-400"
                    style={{
                      filter: mode === "mood-only" ? "blur(5px)" : "blur(0px)",
                    }}
                    aria-label={
                      mode === "mood-only"
                        ? "Entry lines hidden when set to Mood only"
                        : "Visible journal entry lines"
                    }
                  >
                    <div className="h-3 w-2/5 rounded-full bg-[#F5EDE5]/35" />
                    <div className="h-2.5 w-full rounded-full bg-[#C7B5A9]/25" />
                    <div className="h-2.5 w-5/6 rounded-full bg-[#C7B5A9]/20" />
                  </div>
                </motion.div>

                {/* Second abstract entry block (dims when Selected or Mood only) */}
                <motion.div
                  animate={{
                    opacity: mode === "only-me" ? 0.92 : 0.25,
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-[14px] border border-[var(--cocoa-border)] p-4 bg-[#31231E]/60"
                >
                  <div
                    className="space-y-2.5 transition-all duration-400"
                    style={{
                      filter: mode === "only-me" ? "blur(0px)" : "blur(5px)",
                    }}
                  >
                    <div className="h-3 w-1/3 rounded-full bg-[#F5EDE5]/30" />
                    <div className="h-2.5 w-4/5 rounded-full bg-[#C7B5A9]/20" />
                  </div>
                </motion.div>
              </div>

              {/* Segmented control */}
              <div
                role="tablist"
                aria-label="Preview sharing visibility"
                className="mt-5 grid grid-cols-3 gap-1.5 p-1.5 rounded-[14px] bg-[#261B17] border border-[var(--cocoa-border)]"
              >
                {MODES.map((item) => {
                  const active = mode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setMode(item.id)}
                      className={`min-h-[44px] py-2 px-2 rounded-[10px] text-[13px] font-medium transition-colors duration-200 cursor-pointer ${
                        active
                          ? "bg-[#C58A82] text-[#211916] font-semibold"
                          : "text-[#D8B9A8] hover:text-[#F5EDE5]"
                      }`}
                    >
                      {item.id === "selected" ? (
                        <>
                          <span className="min-[480px]:hidden">Selected</span>
                          <span className="hidden min-[480px]:inline">
                            {item.label}
                          </span>
                        </>
                      ) : (
                        item.label
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

              <p className="mt-4 text-[13px] text-[var(--cocoa-text-2)]">
                A preview of the sharing idea.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal variant="body">
          <p className="mt-14 pt-6 border-t border-[var(--cocoa-border)] text-[13px] text-[var(--cocoa-text-2)] max-w-[62ch]">
            We&apos;ll tell you plainly what&apos;s built and what&apos;s coming.
            No overclaiming.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
