import React from "react";

interface IconProps {
  className?: string;
  size?: number;
}

/**
 * Custom MoodFlow logo mark, faithfully drawn from the brand emblem:
 * two open flowing loops joined by a split diagonal ribbon.
 */
export function MoodFlowLogo({
  className = "",
  width = 44,
  height = 24,
  ariaLabel = "MoodFlow mark",
}: {
  className?: string;
  width?: number;
  height?: number;
  ariaLabel?: string;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 120 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={ariaLabel}
    >
      {/* Left-to-top-right sweeping ribbon */}
      <path
        fill="currentColor"
        d="M 46.8 25.4
           C 48.6 27.6, 52.8 27.2, 53.8 24.4
           C 55.2 20.6, 49.4 12.2, 34.8 11.4
           C 19.6 10.6, 9.2 20.8, 9.2 33.4
           C 9.2 46.4, 20.4 55.6, 34.4 54.4
           C 45.8 53.4, 53.8 44.4, 60.4 33.8
           C 66.2 24.5, 72.4 16.4, 83.2 12.6
           C 73.6 13.8, 64.6 19.8, 57.6 30.2
           C 51.0 40.0, 43.2 45.4, 34.4 45.4
           C 24.8 45.4, 18.6 39.4, 18.6 32.6
           C 18.6 24.6, 25.6 19.6, 34.2 19.8
           C 41.2 20.0, 44.4 22.6, 46.8 25.4 Z"
      />
      {/* Right-to-bottom-left sweeping ribbon (180deg symmetry around 60,32) */}
      <path
        fill="currentColor"
        d="M 73.2 38.6
           C 71.4 36.4, 67.2 36.8, 66.2 39.6
           C 64.8 43.4, 70.6 51.8, 85.2 52.6
           C 100.4 53.4, 110.8 43.2, 110.8 30.6
           C 110.8 17.6, 99.6 8.4, 85.6 9.6
           C 74.2 10.6, 66.2 19.6, 59.6 30.2
           C 53.8 39.5, 47.6 47.6, 36.8 51.4
           C 46.4 50.2, 55.4 44.2, 62.4 33.8
           C 69.0 24.0, 76.8 18.6, 85.6 18.6
           C 95.2 18.6, 101.4 24.6, 101.4 31.4
           C 101.4 39.4, 94.4 44.4, 85.8 44.2
           C 78.8 44.0, 75.6 41.4, 73.2 38.6 Z"
      />
    </svg>
  );
}

/* Consistent 1.5px stroke rounded-cap custom SVG icon set */

export function SunIcon({ className = "", size = 18 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
    </svg>
  );
}

export function MoonIcon({ className = "", size = 18 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.2 14.8A8.5 8.5 0 0 1 9.2 3.8a8.5 8.5 0 1 0 11 11Z" />
    </svg>
  );
}

export function ArrowRightIcon({ className = "", size = 17 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 10h12M11.5 5.5 16 10l-4.5 4.5" />
    </svg>
  );
}

export function DiaryBookIcon({ className = "", size = 22 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5.5 4.5A2.5 2.5 0 0 1 8 2h10.5v18.5H8a2.5 2.5 0 0 0-2.5 2.5V4.5Z" />
      <path d="M5.5 19.5A2.5 2.5 0 0 1 8 17h10.5" />
      <path d="M9.5 7.5h5.5M9.5 11h4" />
    </svg>
  );
}

export function MoodPaletteIcon({ className = "", size = 22 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="8" cy="8.5" r="2.2" />
      <circle cx="16" cy="8.5" r="2.2" />
      <circle cx="12" cy="15.5" r="2.2" />
      <path d="M3.5 12a8.5 8.5 0 1 0 17 0 8.5 8.5 0 1 0-17 0" opacity="0.45" />
    </svg>
  );
}

export function VoiceWaveIcon({ className = "", size = 22 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 10v4M8 7v10M12 4.5v15M16 7.5v9M20 10.5v3" />
    </svg>
  );
}

export function CalendarIcon({ className = "", size = 22 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M8 3v3.5M16 3v3.5M3.5 9.5h17" />
      <circle cx="8.5" cy="14" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="14" r="1" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="14" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MediaFramesIcon({ className = "", size = 22 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3.5" y="5.5" width="14" height="13" rx="2.5" />
      <path d="M17.5 8.5h1.5a2 2 0 0 1 2 2v6.5a2 2 0 0 1-2 2H8.5" />
      <circle cx="8.2" cy="10.2" r="1.2" />
      <path d="m5.5 16.5 3.6-3.6 2.5 2.4 2.2-1.9 2.7 3.1" />
    </svg>
  );
}

export function CircleNodesIcon({ className = "", size = 22 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="2.5" />
      <circle cx="5.5" cy="6.5" r="2" />
      <circle cx="18.5" cy="7.5" r="2" />
      <circle cx="17" cy="18" r="2" />
      <path d="M10.1 10.4 7.1 7.9M13.9 10.7l3-2M13.6 13.9l2.1 2.4" />
    </svg>
  );
}

export function LockLineIcon({ className = "", size = 18 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" />
    </svg>
  );
}

export function InstagramLineIcon({ className = "", size = 18 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PlayLineIcon({ className = "", size = 16 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7.5 5.5 18 12l-10.5 6.5V5.5Z" />
    </svg>
  );
}
