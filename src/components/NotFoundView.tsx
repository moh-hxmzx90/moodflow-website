import React from "react";
import { MagneticButton } from "./MagneticButton";

export function NotFoundView() {
  return (
    <main
      id="main-content"
      className="flex-1 min-h-[82vh] bg-[var(--bg)] pt-[136px] pb-24 flex items-center theme-surface"
    >
      <div className="container-editorial">
        <div className="max-w-[540px] mx-auto text-center flex flex-col items-center">
          {/* Logo's flowing line drawn as a loose tangle */}
          <svg
            width="180"
            height="110"
            viewBox="0 0 180 110"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-[var(--primary)] mb-8"
            aria-hidden="true"
          >
            <path
              d="M 18 68 C 38 66, 48 34, 72 30 C 98 26, 108 58, 86 72 C 66 84, 52 54, 78 44 C 102 35, 130 20, 144 46 C 156 68, 126 92, 104 72 C 88 57, 118 44, 162 56"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="162" cy="56" r="3.5" fill="currentColor" />
          </svg>

          <p className="eyebrow text-[var(--text-aa-muted)]">404</p>
          <h1 className="h2-editorial text-[var(--text)] mt-4">
            This page{" "}
            <span className="italic text-[var(--primary)]">wandered off.</span>
          </h1>
          <p className="body-l text-[var(--text-2)] mt-4">
            The link may have moved, or this page isn&apos;t written yet.
          </p>

          <div className="mt-9">
            <MagneticButton href="/" variant="primary">
              Back home
            </MagneticButton>
          </div>
        </div>
      </div>
    </main>
  );
}
