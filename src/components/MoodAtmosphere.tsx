"use client";

import React, { useEffect, useRef, useState } from "react";
import { MOODS } from "@/lib/moods";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

export type AtmosphereMoodId =
  | "rose"
  | "clay"
  | "sage"
  | "honey"
  | "terracotta"
  | "gold"
  | "none"
  | (typeof MOODS)[number]["id"];

interface LayerSpec {
  id: string;
  rgb: string;
  posA: string;
  posB: string;
}

const ATMOSPHERE_LAYERS: LayerSpec[] = [
  { id: "rose", rgb: "193, 138, 134", posA: "74% 26%", posB: "24% 74%" },       // #C18A86
  { id: "clay", rgb: "216, 185, 168", posA: "28% 30%", posB: "76% 70%" },       // #D8B9A8
  { id: "sage", rgb: "146, 151, 123", posA: "70% 34%", posB: "22% 68%" },       // #92977B
  { id: "honey", rgb: "200, 155, 97", posA: "32% 26%", posB: "72% 76%" },       // #C89B61
  { id: "terracotta", rgb: "184, 117, 88", posA: "76% 28%", posB: "26% 72%" },  // #B87558
  { id: "gold", rgb: "183, 149, 101", posA: "30% 32%", posB: "74% 70%" },       // #B79565
  // Interactive mood colors for Try a Mood picks
  { id: "happy", rgb: "200, 155, 97", posA: "34% 26%", posB: "72% 74%" },
  { id: "excited", rgb: "204, 154, 94", posA: "68% 26%", posB: "28% 72%" },
  { id: "loved", rgb: "193, 138, 134", posA: "72% 28%", posB: "26% 72%" },
  { id: "calm", rgb: "146, 151, 123", posA: "30% 32%", posB: "74% 68%" },
  { id: "grateful", rgb: "183, 149, 101", posA: "66% 30%", posB: "24% 70%" },
  { id: "tired", rgb: "164, 154, 143", posA: "36% 28%", posB: "70% 74%" },
  { id: "numb", rgb: "155, 146, 136", posA: "64% 32%", posB: "30% 70%" },
  { id: "anxious", rgb: "185, 130, 101", posA: "28% 30%", posB: "72% 72%" },
  { id: "sad", rgb: "167, 131, 128", posA: "70% 28%", posB: "26% 74%" },
  { id: "lonely", rgb: "163, 127, 124", posA: "32% 30%", posB: "74% 70%" },
  { id: "angry", rgb: "185, 110, 89", posA: "68% 28%", posB: "28% 72%" },
  { id: "broken", rgb: "168, 120, 120", posA: "30% 28%", posB: "72% 74%" },
];

const RGB_MAP = new Map(ATMOSPHERE_LAYERS.map((l) => [l.id, l.rgb]));

export function MoodAtmosphere({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const [activeMood, setActiveMood] = useState<string>("rose");
  const [activeSectionKey, setActiveSectionKey] = useState<string>("hero");
  const [pickedTryMood, setPickedTryMood] = useState<string | null>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  // Track which Try a Mood chip the visitor selected
  useEffect(() => {
    const onTryMood = (e: Event) => {
      const detail = (e as CustomEvent<{ moodId?: string }>).detail;
      if (detail?.moodId) {
        setPickedTryMood(detail.moodId);
      }
    };
    window.addEventListener("moodflow:try-mood", onTryMood);
    return () => window.removeEventListener("moodflow:try-mood", onTryMood);
  }, []);

  // Observe dominant [data-mood] section by visible vertical pixel height
  useEffect(() => {
    if (reducedMotion) return;
    const container = containerRef.current;
    if (!container) return;

    const visibleHeights = new Map<Element, number>();

    const pickDominant = () => {
      let bestEl: Element | null = null;
      let bestHeight = 0;

      for (const [el, h] of visibleHeights.entries()) {
        if (h > bestHeight) {
          bestHeight = h;
          bestEl = el;
        }
      }

      if (!bestEl) return;
      const moodAttr = bestEl.getAttribute("data-mood");
      const keyAttr = bestEl.getAttribute("data-mood-key") || "";
      if (moodAttr) {
        setActiveMood(moodAttr);
        setActiveSectionKey(keyAttr);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleHeights.set(
            entry.target,
            entry.isIntersecting ? entry.intersectionRect.height : 0
          );
        }
        pickDominant();
      },
      {
        threshold: [0, 0.1, 0.25, 0.4, 0.55, 0.7, 0.85, 1],
      }
    );

    const observeAll = () => {
      const sections = container.querySelectorAll<HTMLElement>("[data-mood]");
      sections.forEach((sec) => observer.observe(sec));
    };

    observeAll();

    // Watch for dynamically hydrated sections mounting inside <main>
    const mo = new MutationObserver(() => {
      observeAll();
    });
    mo.observe(container, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      observer.disconnect();
    };
  }, [containerRef, reducedMotion]);

  // Very slow vertical parallax (~8% of scroll speed), transform-only
  useEffect(() => {
    if (reducedMotion) return;
    const el = parallaxRef.current;
    if (!el) return;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const maxShift = window.innerHeight * 0.95;
      const shift = Math.min(window.scrollY * 0.08, maxShift);
      el.style.transform = `translate3d(0, ${-shift.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reducedMotion]);

  const resolvedMood =
    activeSectionKey === "try-mood" && pickedTryMood
      ? pickedTryMood
      : activeMood;

  // On waitlist section, gently soften tint back toward page background
  const sectionStrength =
    resolvedMood === "none"
      ? 0
      : activeSectionKey === "waitlist"
      ? 0.55
      : 1;

  // Reduced motion: single static warm tint, no cross-fades, no parallax
  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          opacity: "calc(var(--atmo-opacity) * 0.75)",
          backgroundImage:
            "radial-gradient(ellipse 80% 70% at 70% 28%, rgba(193, 138, 134, 0.85) 0%, transparent 72%)",
        }}
      />
    );
  }

  const mobileRgb = RGB_MAP.get(resolvedMood) || "193, 138, 134";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      {/* Mobile (< 768px): single lightweight radial-gradient layer with 900ms opacity fade */}
      <div
        className="md:hidden absolute inset-0"
        style={{
          opacity:
            sectionStrength === 0
              ? 0
              : `calc(var(--atmo-opacity) * ${sectionStrength})`,
          transition: "opacity 900ms cubic-bezier(0.22, 1, 0.36, 1)",
          backgroundImage: `radial-gradient(circle at 50% 26%, rgba(${mobileRgb}, 0.9) 0%, transparent 72%)`,
        }}
      />

      {/* Desktop (>= 768px): stacked radial-gradient layers cross-fading by opacity over 1200ms + 8% parallax */}
      <div
        ref={parallaxRef}
        className="hidden md:block absolute inset-x-0 -top-[5vh] h-[210vh]"
        style={{
          opacity: "var(--atmo-opacity)",
        }}
      >
        {ATMOSPHERE_LAYERS.map((layer) => {
          const isActive = resolvedMood === layer.id && sectionStrength > 0;
          const layerOpacity = isActive ? sectionStrength : 0;

          return (
            <div
              key={layer.id}
              className="absolute inset-0"
              style={{
                opacity: layerOpacity,
                transition: "opacity 1200ms cubic-bezier(0.22, 1, 0.36, 1)",
                backgroundImage: `radial-gradient(ellipse 75% 55% at ${layer.posA}, rgba(${layer.rgb}, 0.92) 0%, transparent 72%), radial-gradient(ellipse 68% 52% at ${layer.posB}, rgba(${layer.rgb}, 0.7) 0%, transparent 70%)`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
