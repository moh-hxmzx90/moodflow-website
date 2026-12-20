"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface MoodOrbsProps {
  accentColor?: string | null;
  subtle?: boolean;
}

const ORB_SPECS = [
  {
    id: "honey",
    color: "#C89B61",
    size: 380,
    top: "-6%",
    left: "8%",
    opacity: 0.3,
    animClass: "animate-orb-1",
    factor: 18,
    mobileVisible: true,
  },
  {
    id: "rose",
    color: "#C18A86",
    size: 420,
    top: "12%",
    right: "-4%",
    opacity: 0.28,
    animClass: "animate-orb-2",
    factor: -16,
    mobileVisible: true,
  },
  {
    id: "olive",
    color: "#92977B",
    size: 310,
    bottom: "4%",
    left: "28%",
    opacity: 0.26,
    animClass: "animate-orb-3",
    factor: 14,
    mobileVisible: false,
  },
  {
    id: "clay",
    color: "#D8B9A8",
    size: 340,
    top: "44%",
    left: "-6%",
    opacity: 0.34,
    animClass: "animate-orb-2",
    factor: 12,
    mobileVisible: false,
  },
  {
    id: "mauve",
    color: "#A78380",
    size: 260,
    bottom: "-4%",
    right: "18%",
    opacity: 0.26,
    animClass: "animate-orb-1",
    factor: -14,
    mobileVisible: false,
  },
];

export function MoodOrbs({ accentColor = null, subtle = false }: MoodOrbsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { amount: 0.05 });
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) return;

    let rafId = 0;
    const onPointerMove = (e: PointerEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        setPointerOffset({ x: nx, y: ny });
      });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {ORB_SPECS.map((orb, index) => {
        const shiftX = pointerOffset.x * orb.factor * 1.4;
        const shiftY = pointerOffset.y * orb.factor * 1.4;
        const resolvedColor =
          accentColor && index < 2 ? accentColor : orb.color;
        const resolvedOpacity = subtle ? orb.opacity * 0.72 : orb.opacity;

        return (
          <div
            key={orb.id}
            className={`${orb.mobileVisible ? "block" : "hidden md:block"} absolute`}
            style={{
              width: orb.size,
              height: orb.size,
              top: orb.top,
              left: orb.left,
              right: orb.right,
              bottom: orb.bottom,
              transform: `translate3d(${shiftX}px, ${shiftY}px, 0)`,
              transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <div
              className={`w-full h-full rounded-full ${orb.animClass} blur-[36px] md:blur-[80px]`}
              style={{
                backgroundColor: resolvedColor,
                opacity: resolvedOpacity,
                animationPlayState: inView ? "running" : "paused",
                transition: "background-color 600ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
