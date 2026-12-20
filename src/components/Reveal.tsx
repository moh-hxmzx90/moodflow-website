"use client";

import React, { useEffect, useRef } from "react";
import { useAnimate, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

export type RevealVariant = "headline" | "body" | "item" | "media";

interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  staggerIndex?: number;
  /** Optional cap (in seconds) on computed delay when viewport width < 768px */
  mobileDelayCap?: number;
  className?: string;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Reveal({
  children,
  variant = "body",
  delay,
  staggerIndex = 0,
  mobileDelayCap,
  className = "",
}: RevealProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const isInView = useInView(scope, { once: true, amount: 0.15 });
  const reducedMotion = usePrefersReducedMotion();

  const primedRef = useRef(false);
  const revealedRef = useRef(false);

  useEffect(() => {
    if (reducedMotion || revealedRef.current) return;
    const el = scope.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.height === 0 || rect.top < window.innerHeight) {
      revealedRef.current = true;
      return;
    }

    primedRef.current = true;

    if (variant === "headline") {
      animate(
        el,
        {
          opacity: 0,
          y: 24,
          filter: "blur(5px)",
          willChange: "transform, opacity, filter",
        },
        { duration: 0 }
      );
    } else if (variant === "media") {
      animate(
        el,
        { opacity: 0, scale: 0.96, willChange: "transform, opacity" },
        { duration: 0 }
      );
    } else if (variant === "item") {
      animate(
        el,
        { opacity: 0, y: 18, willChange: "transform, opacity" },
        { duration: 0 }
      );
    } else {
      animate(
        el,
        { opacity: 0, y: 16, willChange: "transform, opacity" },
        { duration: 0 }
      );
    }
  }, [animate, reducedMotion, scope, variant]);

  useEffect(() => {
    if (!isInView || !primedRef.current || revealedRef.current) return;
    const el = scope.current;
    if (!el) return;

    revealedRef.current = true;

    if (reducedMotion) {
      animate(
        el,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          willChange: "auto",
        },
        { duration: 0 }
      );
      return;
    }

    const isMobile =
      typeof window !== "undefined" && window.innerWidth < 768;

    const releaseWillChange = () => {
      if (scope.current) {
        animate(scope.current, { willChange: "auto" }, { duration: 0 });
      }
    };

    if (variant === "headline") {
      animate(
        el,
        { opacity: 1, y: 0, filter: "blur(0px)" },
        { duration: 0.7, delay: delay ?? 0, ease: EASE }
      ).then(releaseWillChange);
    } else if (variant === "media") {
      animate(
        el,
        { opacity: 1, scale: 1 },
        { duration: 0.8, delay: delay ?? 0, ease: EASE }
      ).then(releaseWillChange);
    } else if (variant === "item") {
      const rawDelay = (delay ?? 0) + staggerIndex * 0.08;
      const computedDelay =
        isMobile && typeof mobileDelayCap === "number"
          ? Math.min(rawDelay, mobileDelayCap)
          : rawDelay;

      animate(
        el,
        { opacity: 1, y: 0 },
        { duration: 0.6, delay: computedDelay, ease: EASE }
      ).then(releaseWillChange);
    } else {
      animate(
        el,
        { opacity: 1, y: 0 },
        { duration: 0.6, delay: delay ?? 0.1, ease: EASE }
      ).then(releaseWillChange);
    }
  }, [
    animate,
    delay,
    isInView,
    mobileDelayCap,
    reducedMotion,
    scope,
    staggerIndex,
    variant,
  ]);

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
