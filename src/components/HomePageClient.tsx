"use client";

import React, { useRef } from "react";
import dynamic from "next/dynamic";
import { HeroSection } from "./sections/HeroSection";
import { MoodTicker } from "./sections/MoodTicker";
import { FlowingLine } from "./FlowingLine";
import { MoodAtmosphere } from "./MoodAtmosphere";

const TheFeelingSection = dynamic(
  () =>
    import("./sections/TheFeelingSection").then((m) => m.TheFeelingSection),
  { ssr: true }
);

const PinnedStorySection = dynamic(
  () =>
    import("./sections/PinnedStorySection").then((m) => m.PinnedStorySection),
  { ssr: true }
);

const TryMoodSection = dynamic(
  () => import("./sections/TryMoodSection").then((m) => m.TryMoodSection),
  { ssr: true }
);

const FeaturesBentoSection = dynamic(
  () =>
    import("./sections/FeaturesBentoSection").then(
      (m) => m.FeaturesBentoSection
    ),
  { ssr: true }
);

const PrivacySection = dynamic(
  () => import("./sections/PrivacySection").then((m) => m.PrivacySection),
  { ssr: true }
);

const YourCircleSection = dynamic(
  () =>
    import("./sections/YourCircleSection").then((m) => m.YourCircleSection),
  { ssr: true }
);

const WhoItsForSection = dynamic(
  () => import("./sections/WhoItsForSection").then((m) => m.WhoItsForSection),
  { ssr: true }
);

const FounderNoteSection = dynamic(
  () =>
    import("./sections/FounderNoteSection").then((m) => m.FounderNoteSection),
  { ssr: true }
);

const FaqSection = dynamic(
  () => import("./sections/FaqSection").then((m) => m.FaqSection),
  { ssr: true }
);

const FinalWaitlistSection = dynamic(
  () =>
    import("./sections/FinalWaitlistSection").then(
      (m) => m.FinalWaitlistSection
    ),
  { ssr: true }
);

export function HomePageClient() {
  const mainRef = useRef<HTMLElement>(null);

  return (
    <main id="main-content" ref={mainRef} className="relative flex-1">
      <MoodAtmosphere containerRef={mainRef} />
      <FlowingLine containerRef={mainRef} />
      <HeroSection />
      <MoodTicker />
      <TheFeelingSection />
      <PinnedStorySection />
      <TryMoodSection />
      <FeaturesBentoSection />
      <PrivacySection />
      <YourCircleSection />
      <WhoItsForSection />
      <FounderNoteSection />
      <FaqSection />
      <FinalWaitlistSection />
    </main>
  );
}
