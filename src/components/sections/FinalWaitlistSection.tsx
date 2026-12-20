"use client";

import React, { useState } from "react";
import { MoodOrbs } from "../MoodOrbs";
import { WaitlistForm } from "../WaitlistForm";
import { Reveal } from "../Reveal";

export function FinalWaitlistSection() {
  const [succeeded, setSucceeded] = useState(false);

  return (
    <section
      id="waitlist"
      data-mood="honey"
      data-mood-key="waitlist"
      aria-labelledby="waitlist-heading"
      className="relative min-h-[80vh] bg-[var(--bg)] section-pad flex items-center overflow-hidden theme-surface"
    >
      {/* Orbs gently brighten on waitlist success */}
      <MoodOrbs subtle={!succeeded} />

      <div className="container-editorial relative z-10">
        <div className="max-w-[680px] mx-auto text-center">
          <Reveal variant="headline">
            <p className="eyebrow text-[var(--text-aa-muted)]">WAITLIST</p>

            <h2
              id="waitlist-heading"
              className="h2-editorial text-[var(--text)] mt-4"
            >
              {succeeded ? (
                "You're in. Talk soon."
              ) : (
                <>
                  Be there at the{" "}
                  <span className="italic text-[var(--primary)]">start.</span>
                </>
              )}
            </h2>
          </Reveal>

          <Reveal variant="body">
            <p className="body-l text-[var(--text-2)] mt-4 max-w-[46ch] mx-auto">
              {succeeded
                ? "We've saved your place. You'll hear from us once, when MoodFlow arrives on Google Play."
                : "Join the waitlist. We'll write to you once, when MoodFlow is on Google Play."}
            </p>

            <div className="mt-10 max-w-[560px] mx-auto">
              <WaitlistForm
                source="final-cta"
                variant="full"
                onSuccessChange={setSucceeded}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
