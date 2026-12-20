"use client";

import React from "react";
import { SpotlightCard } from "../SpotlightCard";
import { Reveal } from "../Reveal";
import {
  CalendarIcon,
  CircleNodesIcon,
  DiaryBookIcon,
  MediaFramesIcon,
  MoodPaletteIcon,
  VoiceWaveIcon,
} from "../Icons";

export function FeaturesBentoSection() {
  return (
    <section
      id="features"
      data-mood="terracotta"
      data-mood-key="features"
      aria-labelledby="features-heading"
      className="bg-[var(--surface)] section-pad theme-surface"
    >
      <div className="container-editorial relative z-10">
        {/* Header cols 1-7 left-aligned */}
        <div className="grid grid-cols-1 lg:grid-cols-12 mb-12 md:mb-16">
          <div className="lg:col-span-7">
            <Reveal variant="headline">
              <p className="eyebrow text-[var(--text-aa-muted)]">
                WHAT&apos;S INSIDE
              </p>
              <h2
                id="features-heading"
                className="h2-editorial text-[var(--text)] mt-4"
              >
                A diary that fits how you{" "}
                <span className="italic text-[var(--primary)]">actually</span>{" "}
                feel.
              </h2>
            </Reveal>
          </div>
        </div>

        {/* Asymmetric bento: 1-col phones, 2-col tablets (768-1023px), 12-col desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 auto-rows-auto">
          {/* Card A: spans both tablet cols, cols 1-7 row 1-2 desktop */}
          <Reveal
            variant="item"
            staggerIndex={0}
            className="md:col-span-2 lg:col-span-7 lg:row-span-2"
          >
            <SpotlightCard className="h-full bg-[var(--bg)] border border-[var(--border)] theme-surface justify-between">
              <div>
                <div className="text-[var(--primary)] mb-5">
                  <DiaryBookIcon size={24} />
                </div>
                <h3 className="text-[22px] font-semibold tracking-[-0.01em] text-[var(--text)]">
                  Private diary
                </h3>
                <p className="mt-2.5 text-[16px] text-[var(--text-2)] max-w-[46ch]">
                  Write, edit and keep entries with photos, videos, audio and
                  documents. Private unless you decide otherwise.
                </p>
              </div>

              {/* Abstract layered paper sheets & flowing ink line */}
              <div
                aria-hidden="true"
                className="mt-8 relative h-[180px] flex items-center justify-center"
              >
                <svg
                  viewBox="0 0 360 150"
                  className="w-full max-w-[360px] h-full overflow-visible"
                  fill="none"
                >
                  <rect
                    x="44"
                    y="24"
                    width="260"
                    height="108"
                    rx="16"
                    transform="rotate(-3 174 78)"
                    fill="var(--clay)"
                    fillOpacity="0.45"
                    stroke="var(--border)"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="52"
                    y="18"
                    width="260"
                    height="108"
                    rx="16"
                    transform="rotate(2 182 72)"
                    fill="var(--surface)"
                    stroke="var(--border)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 88 58 Q 140 42, 184 64 T 278 56"
                    stroke="var(--primary)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 88 82 H 236 M 88 98 H 192"
                    stroke="var(--text-2)"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <circle cx="278" cy="56" r="5" fill="#92977B" />
                </svg>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card B */}
          <Reveal
            variant="item"
            staggerIndex={1}
            className="md:col-span-1 lg:col-span-5 lg:row-span-1"
          >
            <SpotlightCard
              spotlightColor="rgba(216, 185, 168, 0.14)"
              className="h-full bg-[#49372F] text-[#F5EDE5] border border-[#5E473D]"
            >
              <div className="text-[#D8B9A8] mb-5">
                <MoodPaletteIcon size={24} />
              </div>
              <h3 className="text-[22px] font-semibold tracking-[-0.01em] text-[#F5EDE5]">
                Twelve moods.
              </h3>
              <p className="mt-2 text-[16px] text-[#D8B9A8]">
                Quick to reach. Easy to look back on.
              </p>

              {/* Abstract overlapping muted mood orbs */}
              <div className="mt-6 flex items-center" aria-hidden="true">
                <svg viewBox="0 0 220 44" className="w-[220px] h-[44px]" fill="none">
                  <circle cx="22" cy="22" r="14" fill="#C89B61" fillOpacity="0.88" />
                  <circle cx="48" cy="22" r="14" fill="#C18A86" fillOpacity="0.88" />
                  <circle cx="74" cy="22" r="14" fill="#92977B" fillOpacity="0.88" />
                  <circle cx="100" cy="22" r="14" fill="#B79565" fillOpacity="0.88" />
                  <circle cx="126" cy="22" r="14" fill="#A49A8F" fillOpacity="0.88" />
                  <circle cx="152" cy="22" r="14" fill="#B98265" fillOpacity="0.88" />
                  <circle cx="178" cy="22" r="14" fill="#A87878" fillOpacity="0.88" />
                </svg>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card C */}
          <Reveal
            variant="item"
            staggerIndex={2}
            className="md:col-span-1 lg:col-span-5 lg:row-span-1"
          >
            <SpotlightCard className="h-full bg-[var(--surface-subtle)] border border-[var(--border)] theme-surface">
              <div className="text-[var(--primary)] mb-5">
                <VoiceWaveIcon size={24} />
              </div>
              <h3 className="text-[22px] font-semibold tracking-[-0.01em] text-[var(--text)]">
                Voice diary.
              </h3>
              <p className="mt-2 text-[16px] text-[var(--text-2)]">
                Record it, preview it, keep it.
              </p>

              {/* Pure abstract waveform stroke illustration */}
              <div aria-hidden="true" className="mt-6">
                <svg
                  viewBox="0 0 240 44"
                  className="w-full max-w-[240px] h-[44px]"
                  fill="none"
                >
                  <path
                    d="M 4 22 H 26 L 34 12 L 42 32 L 50 6 L 58 36 L 66 14 L 74 28 L 82 10 L 90 34 L 98 16 L 106 26 L 114 8 L 122 36 L 130 14 L 138 30 L 146 18 L 154 26 H 236"
                    stroke="var(--primary)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="196" cy="22" r="4" fill="var(--primary)" />
                </svg>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card D */}
          <Reveal
            variant="item"
            staggerIndex={3}
            className="md:col-span-1 lg:col-span-4 lg:row-span-1"
          >
            <SpotlightCard className="h-full bg-[var(--bg)] border border-[var(--border)] theme-surface">
              <div className="text-[var(--primary)] mb-5">
                <CalendarIcon size={24} />
              </div>
              <h3 className="text-[22px] font-semibold tracking-[-0.01em] text-[var(--text)]">
                Calendar &amp; search.
              </h3>
              <p className="mt-2 text-[16px] text-[var(--text-2)]">
                Find any day. Filter by mood.
              </p>

              {/* Abstract curved timeline with mood dots */}
              <div aria-hidden="true" className="mt-6">
                <svg
                  viewBox="0 0 220 44"
                  className="w-full max-w-[220px] h-[44px]"
                  fill="none"
                >
                  <path
                    d="M 8 28 Q 56 8, 110 24 T 212 18"
                    stroke="var(--primary)"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <circle cx="24" cy="22" r="5" fill="#C89B61" />
                  <circle cx="70" cy="17" r="5" fill="#92977B" />
                  <circle cx="118" cy="26" r="5" fill="#C18A86" />
                  <circle cx="164" cy="27" r="5" fill="#A49A8F" />
                  <circle cx="204" cy="20" r="5" fill="#B79565" />
                </svg>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card E */}
          <Reveal
            variant="item"
            staggerIndex={4}
            className="md:col-span-1 lg:col-span-4 lg:row-span-1"
          >
            <SpotlightCard className="h-full bg-[var(--bg)] border border-[var(--border)] theme-surface">
              <div className="text-[var(--primary)] mb-5">
                <MediaFramesIcon size={24} />
              </div>
              <h3 className="text-[22px] font-semibold tracking-[-0.01em] text-[var(--text)]">
                Photos, video, files.
              </h3>
              <p className="mt-2 text-[16px] text-[var(--text-2)]">
                A memory is more than text.
              </p>

              {/* Stacked abstract frame layers */}
              <div aria-hidden="true" className="mt-6">
                <svg
                  viewBox="0 0 220 44"
                  className="w-full max-w-[220px] h-[44px]"
                  fill="none"
                >
                  <rect
                    x="10"
                    y="10"
                    width="42"
                    height="28"
                    rx="7"
                    fill="var(--clay)"
                    fillOpacity="0.45"
                    stroke="var(--primary)"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="38"
                    y="6"
                    width="42"
                    height="28"
                    rx="7"
                    fill="var(--surface)"
                    stroke="var(--primary)"
                    strokeWidth="1.5"
                  />
                  <circle cx="52" cy="17" r="3" fill="#C89B61" />
                  <path
                    d="M 46 29 L 58 20 L 66 26 L 73 21 L 76 29"
                    stroke="var(--primary)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card F */}
          <Reveal
            variant="item"
            staggerIndex={5}
            className="md:col-span-2 lg:col-span-4 lg:row-span-1"
          >
            <SpotlightCard className="h-full bg-[var(--bg)] border border-[var(--border)] theme-surface">
              <div className="text-[var(--primary)] mb-5">
                <CircleNodesIcon size={24} />
              </div>
              <h3 className="text-[22px] font-semibold tracking-[-0.01em] text-[var(--text)]">
                Your circle.
              </h3>
              <p className="mt-2 text-[16px] text-[var(--text-2)]">
                Connect with people you trust and choose what each one sees.
              </p>

              {/* Abstract connected nodes */}
              <div aria-hidden="true" className="mt-6">
                <svg
                  viewBox="0 0 220 44"
                  className="w-full max-w-[220px] h-[44px]"
                  fill="none"
                >
                  <path
                    d="M 22 28 Q 62 12, 102 22 T 182 18"
                    stroke="var(--primary)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <circle cx="22" cy="28" r="5" fill="var(--primary)" />
                  <circle
                    cx="102"
                    cy="22"
                    r="5"
                    fill="var(--surface)"
                    stroke="#92977B"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="182"
                    cy="18"
                    r="5"
                    fill="var(--surface)"
                    stroke="#C89B61"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
