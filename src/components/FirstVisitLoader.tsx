"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

/**
 * Opening loader shown on initial load and browser refresh (never on client-side
 * Next.js route navigation), and resilient on slow internet connections:
 *
 * - Pure CSS (`html[data-mf-first-visit="1"] .mf-loader-overlay`) displays the
 *   Rosewood SVG stroke-dashoffset draw & MoodFlow wordmark immediately from
 *   frame 0, even while JS chunks are still downloading on slow connections.
 * - Waits until both ~1.15s of animation AND document load readiness (capped at
 *   3.5s max on stalled connections) before fading out over 350ms (~1.5s total).
 * - Skippable anytime on click, tap, scroll, or key press.
 * - Skipped completely when `prefers-reduced-motion: reduce` is enabled.
 */
export function FirstVisitLoader() {
  const [state, setState] = useState<"active" | "fading" | "gone">("active");
  const dismissedRef = useRef(false);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;

    document.documentElement.setAttribute("data-mf-loader-fading", "1");
    window.dispatchEvent(new CustomEvent("moodflow:loader-fade"));
    setState("fading");

    window.setTimeout(() => {
      document.documentElement.removeAttribute("data-mf-first-visit");
      document.documentElement.removeAttribute("data-mf-loader-fading");
      window.dispatchEvent(new CustomEvent("moodflow:loader-done"));
      setState("gone");
    }, 350);
  }, []);

  useEffect(() => {
    let prefersReduced = false;
    try {
      prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
    } catch {
      prefersReduced = false;
    }

    if (
      prefersReduced ||
      !document.documentElement.hasAttribute("data-mf-first-visit")
    ) {
      document.documentElement.removeAttribute("data-mf-first-visit");
      window.dispatchEvent(new CustomEvent("moodflow:loader-done"));
      const t = window.setTimeout(() => setState("gone"), 0);
      return () => window.clearTimeout(t);
    }

    let minElapsed = false;
    let pageLoaded = document.readyState === "complete";

    const tryDismiss = () => {
      if (minElapsed && pageLoaded) {
        dismiss();
      }
    };

    const minTimer = window.setTimeout(() => {
      minElapsed = true;
      tryDismiss();
    }, 1150);

    // Safety cap so a stalled third-party request never traps the loader
    const maxCapTimer = window.setTimeout(() => {
      dismiss();
    }, 3500);

    const onWindowLoad = () => {
      pageLoaded = true;
      tryDismiss();
    };

    if (!pageLoaded) {
      window.addEventListener("load", onWindowLoad, { once: true });
    }

    const onSkip = () => {
      dismiss();
    };

    window.addEventListener("keydown", onSkip, { passive: true });
    window.addEventListener("wheel", onSkip, { passive: true });
    window.addEventListener("touchmove", onSkip, { passive: true });

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxCapTimer);
      window.removeEventListener("load", onWindowLoad);
      window.removeEventListener("keydown", onSkip);
      window.removeEventListener("wheel", onSkip);
      window.removeEventListener("touchmove", onSkip);
    };
  }, [dismiss]);

  if (state === "gone") {
    return null;
  }

  return (
    <div
      role="status"
      aria-label="Loading MoodFlow"
      onClick={dismiss}
      onPointerDown={dismiss}
      className={`mf-loader-overlay fixed inset-0 z-[100] bg-[var(--bg)] flex-col items-center justify-center px-6 cursor-pointer select-none transition-opacity duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        state === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <svg
          width="108"
          height="58"
          viewBox="0 0 120 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-[var(--primary)]"
          aria-hidden="true"
        >
          {/* Soft guide trace */}
          <path
            d="M 48 26 C 42 16, 14 14, 14 32 C 14 50, 44 52, 60 32 C 76 12, 106 14, 106 32 C 106 50, 78 48, 72 38"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Pure CSS stroke-dashoffset self-drawing path (works before JS hydrates) */}
          <path
            d="M 48 26 C 42 16, 14 14, 14 32 C 14 50, 44 52, 60 32 C 76 12, 106 14, 106 32 C 106 50, 78 48, 72 38"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            pathLength={1}
            className="mf-loader-stroke"
          />
        </svg>

        <span className="mf-loader-wordmark font-semibold text-[20px] tracking-[-0.015em] text-[var(--text)]">
          MoodFlow
        </span>
      </div>
    </div>
  );
}
