import React from "react";
import Image from "next/image";

/**
 * Drop-in replacement component for real Android app screenshots once ready.
 *
 * TODO (Before or after launch):
 * 1. Place crisp PNG/WebP screenshots in `public/screenshots/` (e.g. `hero.webp`, `step-1.webp`..`step-4.webp`).
 * 2. In `HeroSection.tsx` or `PinnedStorySection.tsx`, pass `screenshotSrc="/screenshots/hero.webp"` to `<PhoneMockup />`
 *    or render `<AppScreenshot src="/screenshots/hero.webp" alt="MoodFlow mood check-in screen" />` inside the phone frame.
 */
interface AppScreenshotProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}

export function AppScreenshot({
  src,
  alt,
  priority = false,
  className = "",
}: AppScreenshotProps) {
  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 286px, 308px"
        priority={priority}
        className="object-cover object-top"
      />
    </div>
  );
}
