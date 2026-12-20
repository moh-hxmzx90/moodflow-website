"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    if (document.documentElement.hasAttribute("data-mf-first-visit")) {
      lenis.stop();
    }

    const onLoaderDone = () => {
      lenis.start();
    };
    window.addEventListener("moodflow:loader-done", onLoaderDone);

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Expose globally so anchor links can call smooth scroll if needed
    (window as unknown as { __moodflowLenis?: Lenis }).__moodflowLenis = lenis;

    return () => {
      window.removeEventListener("moodflow:loader-done", onLoaderDone);
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete (window as unknown as { __moodflowLenis?: Lenis }).__moodflowLenis;
    };
  }, []);

  return null;
}
