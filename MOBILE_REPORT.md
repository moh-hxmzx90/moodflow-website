# MoodFlow Mobile Report (`360px`, `390px`, `768px`)

> **Scope & Inspection Note:** No mobile-specific code edits were made during this pass. Live Chrome DevTools remote inspection could not connect in this environment (`DevToolsActivePort` not present on the machine), so every finding below is derived from a line-by-line audit of the implemented DOM, Tailwind breakpoints, CSS tokens, and animation hooks (`Reveal.tsx`, `SmoothScroll.tsx`, `PinnedStorySection.tsx`, `MoodOrbs.tsx`, `FlowingLine.tsx`, etc.). Runtime touch-device testing on a physical mid-range Android phone is still recommended to confirm frame pacing in person.

---

## 1. How the New `<Reveal>` Scroll Animation Behaves on Mobile

Implemented in `src/components/Reveal.tsx` using Framer Motion (`useAnimate` + `useInView({ once: true, amount: 0.15 })`) with progressive enhancement:

- **Zero hidden content before JS loads:** SSR HTML renders every element at `opacity: 1` with no initial transform or blur. On mount, `Reveal` checks `rect.top < window.innerHeight`; anything already visible or above the fold stays untouched (`no flash of invisible text`), while elements below the fold are primed off-screen (`headline`: `y: 24px`, `blur(5px)`, `700ms`; `body`: `y: 16px`, `600ms`, `+100ms` delay; `item`: `y: 18px`, `600ms`, `80ms` stagger; `media`: `scale: 0.96`, `800ms`) with easing `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Trigger point & once-only behavior:** Elements animate once when `15%` enters the viewport and never re-hide on scroll-up. Under `prefers-reduced-motion: reduce`, priming and motion are bypassed completely.
- **Mobile observations & potential friction points:**
  1. **12-chip stagger in "Try a mood" (`TryMoodSection.tsx`):** On desktop (`md:grid-cols-6`), 12 chips span 2 rows. On `360px` and `390px` (`grid-cols-2`), they stack into 6 rows while keeping `staggerIndex={idx}` (`0..11`). Because `delay = idx * 0.08s`, the 12th chip waits up to `880ms` before starting its `600ms` fade (`~1.48s` total after entering view), which can feel slightly slow when scrolling quickly on a phone.
  2. **Inside sticky stacking cards (`PinnedStorySection.tsx`):** Cards `02 / 04` through `04 / 04` start below the initial fold, so their inner headline/body `<Reveal>` wrappers prime and animate as each card rises into view. Because `amount: 0.15` triggers as soon as `15%` of the text block enters from the bottom of the screen, the text finishes revealing before the card reaches its sticky top offset.
  3. **Tall cards & sections:** Even the tallest single cards (`FeaturesBentoSection` Card A and `PrivacySection` demo card at `~420–470px` on `360px` width) only need `~65–70px` visible to cross the `15%` threshold, so nothing should get stuck invisible.

---

## 2. Section-by-Section Mobile Audit (`360px`, `390px`, `768px`)

### Navigation & Mobile Menu (`Nav.tsx`)
- **Behavior:** Sticky `72px` header transitions from transparent to `--surface-nav` (`90%` opacity + `1px` `--border` bottom, no blur) after `40px` scroll. Mobile right-side cluster holds the `44×44px` theme button, `Join` pill (`min-h-[44px]`), and `44×44px` hamburger button.
- **Mobile menu:** Full-screen `--bg` drawer with large `38px` Lora links fading up sequentially, focus trap, and `Escape` key support; `"Join the waitlist"` button opens the shared waitlist modal with `autoFocusInput`.
- **Issues / Cramped areas:** At `360px`, the brand mark + `"MoodFlow"` wordmark (`18px`) plus 3 right-side `44px` interactive controls leave narrow horizontal breathing room in the middle of the `72px` bar.

### S1. Hero (`HeroSection.tsx`, `MoodOrbs.tsx`, `PhoneMockup.tsx`)
- **Behavior:** Single-column stack (`grid-cols-1 lg:grid-cols-12`): copy + compact `WaitlistForm` + `"See how it works"` button first, floating Android phone mockup + `"Design preview..."` note below.
- **Simplified/hidden:** 3 of 5 background `MoodOrbs` are hidden on mobile (`hidden md:block`); remaining 2 orbs cap blur at `blur-[36px]`; 3D pointer tilt is disabled on coarse pointers; bottom-left `"Scroll"` cue is hidden (`hidden md:flex`).
- **Issues / Cramped areas:** The phone frame (`w-[286px] aspect-[9/18.6]` = `591px` tall) sits completely below the fold on `360×640`–`390×844`, making total Hero height `~1,200px+` on mobile. Also, `PhoneMockup` renders 4 internal `blur(38px)` orbs inside the screen (`6` total blurred layers inside the Hero on mobile).

### S2. Mood Ticker (`MoodTicker.tsx`)
- **Behavior:** `88px` tall horizontal marquee, slowed from `40s` (desktop) to `56s` linear on `< 768px`.
- **Issues:** `.marquee-wrapper:hover .animate-mood-marquee { animation-play-state: paused; }` also triggers on mobile tap-hover states—tapping the ticker on touch screens pauses the marquee until tapping elsewhere.

### S3. The Feeling (`TheFeelingSection.tsx`)
- **Behavior:** `section-pad-generous` (`96px` vertical padding on `< 768px`), `28px` Lora statement (`36px` at `640px+`) with GSAP ScrollTrigger word-by-word opacity/color scrub (`0.35 → 1`), followed by `<Reveal variant="body">` on the Rosewood-ruled line.
- **Issues:** Clean and well-proportioned across `360px`–`768px`; no overlap or clipping.

### S4. How It Feels (`PinnedStorySection.tsx`)
- **Behavior:** 4 full-width `32px`-radius cards (`01 / 04`–`04 / 04`) in a `gap-10 sm:gap-14` vertical stack (`position: sticky` at `top: 84px + index * 18px`, `84px` to `138px`), scaling down (`1 → 0.94`) and dimming (`1 → 0.8`, illustration `1 → 0.45`) via Framer Motion `useScroll` + `useTransform`. Layout switches from 2-column (`lg:grid-cols-12`) to stacked text-above-illustration below `1024px`.
- **Issues / Limitations:**
  - At `360px` and `390px`, each card's stacked height is `~520–560px` (`p-7` + text + `220–250px` illustration). Combined with card `04 / 04`'s `138px` sticky offset (`138 + 540 = ~678px`), the bottom edge of the 4th card extends slightly past a `640px`-tall mobile viewport until the stack finishes and scrolls up.
  - At `768px` (`sm:` to `< lg:`), cards still stack vertically rather than using the desktop 2-column `lg:h-[78vh]` split, while padding increases to `sm:p-12` (`48px`) and illustrations expand to `320px`, making cards `~680px` tall on portrait tablets.

### S5. Try a Mood (`TryMoodSection.tsx`)
- **Behavior:** Centered header + `grid-cols-2 sm:grid-cols-3 md:grid-cols-6` mood chips (`56px` tall, `20px` radius), interactive message card, and disclaimer (`"This is a preview of the idea, not a diagnosis."`).
- **Simplified:** Background accent orb uses `blur-[38px]` on `< 768px` (`md:blur-[95px]` desktop).
- **Issues:** Aside from the `0..11` stagger delay noted in Section 1, chip tap targets (`56px` tall, `~150px` wide at `360px`) are comfortable and accessible.

### S6. Features Bento (`FeaturesBentoSection.tsx`)
- **Behavior:** Asymmetric 12-column bento grid collapses to a single-column stack (`grid-cols-1 lg:grid-cols-12`) across `360px`, `390px`, and `768px`. Desktop pointer-follow spotlight (`SpotlightCard`) automatically skips coarse pointers.
- **Issues:** Because the asymmetric grid switches at `lg:` (`1024px`), `768px` tablets render 6 full-width stacked cards instead of a 2-column layout, making the section vertically long on tablet.

### S7. Privacy (`PrivacySection.tsx`)
- **Behavior:** Full-bleed Cocoa section (`#49372F` light / `#392923` dark) stacks the 3-row privacy list above the interactive `"Who can see this?"` abstract preview card and `"Only me / Selected entries / Mood only"` segmented control (`min-h-[44px]` tabs).
- **Issues / Cramped areas:** At `360px`, the 3-column tab bar (`grid-cols-3`) gives each tab `~85px` width (`text-[13px]`), causing `"Selected entries"` to wrap tightly onto two lines inside the `44px`-high button.

### S8. Your Circle (`YourCircleSection.tsx`)
- **Behavior:** Left copy stacks above the `aspect-[460/360]` SVG constellation card (`viewBox="0 0 440 350"`).
- **Issues / Too small on mobile:** Because the SVG labels (`"Mood only"`, `"Selected entries"`, `"Entire diary"`, `"Maya"`, `"Sam"`, `"Partner"`, `"Sister"`) are rendered as `<text className="text-[11px] / text-[12px]">` inside a `440px`-wide `viewBox`, scaling down to `~280px` wide on a `360px` phone shrinks those SVG text labels proportionally to **~`7–8px` effective visual size**, making them hard to read without zooming.

### S9. Who It's For (`WhoItsForSection.tsx`)
- **Behavior:** Desktop staggered vertical offsets (`lg:translate-y-0 / 64px / 32px`) flatten into a clean single-column stack (`gap-10`) on `< 1024px`, followed by the non-medical disclaimer.
- **Issues:** None; spacing and `28px` Lora titles read cleanly at all mobile widths.

### S10. Founder Note (`FounderNoteSection.tsx`)
- **Behavior:** Portrait placeholder (`aspect-[4/5] max-w-[340px]`) stacks above `"A NOTE FROM THE MAKER"`, the Lora letter (`21px`), Caveat signature, and Instagram button (`min-h-[52px]`).
- **Issues:** On `360px`–`390px`, the `4:5` portrait placeholder takes `~390px` of vertical height before the letter begins.

### S11. FAQ (`FaqSection.tsx`)
- **Behavior:** Single-column accordion (`max-w-[820px]`), one item open at a time, rotating `+` icon, smooth height animation.
- **Issues:** None; `21px` Lora questions and `py-6` hit targets work cleanly on narrow screens.

### S12. Final Waitlist (`FinalWaitlistSection.tsx`) & Footer (`Footer.tsx`)
- **Behavior:** Waitlist input (`60px`) and button (`60px`) stack cleanly on `< 640px`. Footer displays top logo + tagline, 2-column link grid (`grid-cols-2 sm:grid-cols-3` on `< 640px`), copyright, and `@moodflow.offical`.
- **Simplified:** `MoodOrbs` uses subtle opacity (`0.72×`) and `blur-[36px]` on mobile; `FlowingLine` is hidden on `< 768px` (`hidden md:block`) so mobile reading stays unobstructed.
- **Issues:** In the Footer on `< 640px`, `grid-cols-2` leaves the 3rd column (`Legal`) on a second row by itself (`Product` + `Company` on row 1, `Legal` on row 2), which is functional and has `44px` tap targets, though slightly asymmetrical.

### Secondary Pages (`/privacy`, `/terms`, `/contact`, `/404`)
- **`/privacy` & `/terms`:** Rendered in a `680px` reading column with `24px` side padding (`16px` body text, `1.7` line-height, `Lora` headings with `<Reveal>`). Very clean and comfortable on `360px`, `390px`, and `768px`.
- **`/contact`:** `600px` card with `52px` inputs (`16px` font size, preventing iOS Safari auto-zoom) and `44px+` submit button.
- **`/404`:** Centered tangled-line SVG, `Lora` headline, and `"Back home"` button; fits cleanly within a single mobile viewport.

---

## 3. Scroll Feel (Lenis, Sticky Sections & Overscroll)

- **Lenis on touch devices (`SmoothScroll.tsx`):** Configured with `duration: 1.15, smoothWheel: true, touchMultiplier: 1.4` and synced to `gsap.ticker` + `ScrollTrigger.update`. Because `smoothTouch` is not forced on (`false` by default in Lenis), mobile touch scrolling uses native browser momentum rather than JS scroll-hijacking—avoiding touch-drag lag or rubber-band fighting on iOS/Android.
- **Sticky & scrubbed sections:**
  - `How it feels` (`PinnedStorySection`) uses native `position: sticky` inside normal flow rather than a `400vh` JS pin, so there is **no scroll trapping** and no layout jump when entering/leaving the section.
  - `The feeling` (`TheFeelingSection`) uses GSAP `ScrollTrigger` `scrub: 0.6` on word opacity/color without pinning.
- **Overscroll:** `html` and `body` use `overflow-x: clip` (which preserves `position: sticky` while blocking horizontal scroll). Native vertical overscroll bounce/glow works normally since touch scrolling is not hijacked.

---

## 4. Performance on Mid-Range Android

- **Strengths:**
  - `FlowingLine` (`<svg>` spanning full page height) is hidden on `< 768px` (`hidden md:block`), saving mobile paint/composite overhead.
  - Ambient `MoodOrbs` drop from 5 orbs to 2 on mobile and cap blur at `36px–38px` (`<= 40px`), avoiding expensive mobile GPU Gaussian blur passes.
  - Below-the-fold sections are code-split via `next/dynamic`, fonts use `next/font/google` with `display: swap`, and `<Reveal>` avoids hiding SSR HTML or triggering layout shifts (`transform`, `opacity`, light `5px` blur on headlines only).
- **Watch-outs for budget/mid-range Android GPUs:**
  1. **Hero stacked layers:** Hero still combines 2 section orbs (`blur-[36px]`), 4 inner phone orbs (`blur(38px)`), a continuous `7s` floating animation (`animate-phone-float`), a fixed `.paper-grain` SVG noise overlay (`inset-0 z-90 opacity-0.03`), and the `MoodTicker` marquee nearby—stacked full-screen `feTurbulence` noise + multiple blurred divs can cause mild frame drops during initial scroll on lower-end Adreno/Mali GPUs.
  2. **Simultaneous Framer Motion `useScroll` listeners:** `PinnedStorySection` drives 4 sticky cards (`scale`, `opacity`, `illusOpacity`) continuously on scroll alongside `ScrollTrigger` and `IntersectionObserver` instances from `<Reveal>`. Since only `transform` and `opacity` animate, main-thread layout stays clean, though keeping `will-change: transform, opacity` on all 4 cards simultaneously allocates 4 GPU compositor layers during the section.
