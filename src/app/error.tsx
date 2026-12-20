"use client";

import React from "react";
import { MagneticButton } from "@/components/MagneticButton";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      id="main-content"
      className="flex-1 min-h-[82vh] bg-[var(--bg)] pt-[136px] pb-24 flex items-center theme-surface"
    >
      <div className="container-editorial">
        <div className="max-w-[540px] mx-auto text-center flex flex-col items-center">
          <svg
            width="140"
            height="72"
            viewBox="0 0 120 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-[var(--primary)] mb-7"
            aria-hidden="true"
          >
            <path
              d="M 16 42 C 34 18, 68 18, 78 36 C 88 52, 54 54, 48 38 C 44 26, 74 18, 104 28"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>

          <p className="eyebrow text-[var(--text-aa-muted)]">
            SOMETHING PAUSED
          </p>
          <h1 className="h2-editorial text-[var(--text)] mt-4">
            We couldn&apos;t load this{" "}
            <span className="italic text-[var(--primary)]">page.</span>
          </h1>
          <p className="body-l text-[var(--text-2)] mt-4">
            Try refreshing this view, or head back to the start.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton type="button" variant="primary" onClick={reset}>
              Try again
            </MagneticButton>
            <MagneticButton href="/" variant="secondary">
              Back home
            </MagneticButton>
          </div>
        </div>
      </div>
    </main>
  );
}
