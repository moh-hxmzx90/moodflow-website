import React from "react";
import { InstagramLineIcon } from "../Icons";
import { MagneticButton } from "../MagneticButton";
import { Reveal } from "../Reveal";

export function FounderNoteSection() {
  return (
    <section
      aria-labelledby="founder-heading"
      data-mood="clay"
      data-mood-key="founder"
      className="bg-[var(--bg)] section-pad theme-surface"
    >
      <div className="container-editorial relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left cols 1-4: Placeholder portrait frame */}
          <div className="lg:col-span-4">
            <Reveal variant="media">
              <div
                className="aspect-square max-w-[260px] md:aspect-[4/5] md:max-w-[340px] rounded-[32px] bg-[var(--clay)] border border-[var(--border)] flex flex-col items-center justify-center p-8 text-center"
                role="img"
                aria-label="Founder portrait placeholder"
              >
                <div className="w-12 h-[1px] bg-[#3E302B]/35 mb-4" />
                <p className="text-[16px] font-medium text-[#3E302B]">
                  Add your photo
                </p>
                <p className="text-[12px] text-[#3E302B]/75 mt-1">
                  [Portrait placeholder · 4:5]
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right cols 5-11: Handwritten-feeling founder letter */}
          <div className="lg:col-start-5 lg:col-span-7">
            <Reveal variant="headline">
              <p
                id="founder-heading"
                className="eyebrow text-[var(--text-aa-muted)] mb-6"
              >
                A NOTE FROM THE MAKER
              </p>

              <blockquote className="font-serif-display text-[21px] sm:text-[24px] leading-[1.55] text-[var(--text)] max-w-[54ch]">
                &ldquo;Hi, I&apos;m Mohammad Hamza. I&apos;m building MoodFlow
                because the people closest to us are often the hardest to tell
                the truth. You say &lsquo;I&apos;m okay&rsquo; because you
                don&apos;t want to disturb them, or worry them, or start a
                conversation you&apos;re not ready for. And sometimes you need
                someone right now, but they&apos;re busy or offline, and you
                don&apos;t want to be a burden. I wanted a way to say
                &lsquo;this is how I feel&rsquo; without explaining everything,
                and to let the people I trust understand a little more. I&apos;m
                building it in public, wins and bugs included. If that sounds
                like you, join the waitlist and follow along.&rdquo;
              </blockquote>
            </Reveal>

            <Reveal variant="body">
              <p className="font-script-hand text-[28px] text-[var(--primary)] mt-6">
                — Mohammad Hamza
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton
                  variant="secondary"
                  href="https://instagram.com/moodflow.offical"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="!gap-2.5"
                  ariaLabel="Follow the journey on Instagram (@moodflow.offical)"
                >
                  <InstagramLineIcon size={17} />
                  <span>Follow the journey on Instagram</span>
                </MagneticButton>
                <span className="text-[14px] text-[var(--text-aa-muted)]">
                  @moodflow.offical
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
