"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

interface AnchorPoint {
  x: number;
  y: number;
}

const VIEWBOX_WIDTH = 1200;
const X_PATTERN = [1060, 140, 1080, 120, 1040, 140, 1080, 130, 1050, 160, 1040, 600];

export function FlowingLine({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [height, setHeight] = useState(0);
  const [pathD, setPathD] = useState("");
  const [dots, setDots] = useState<AnchorPoint[]>([]);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const computePath = () => {
      const totalH = container.scrollHeight;
      if (!totalH) return;

      const sections = Array.from(
        container.querySelectorAll<HTMLElement>("section")
      );
      if (!sections.length) return;

      const points: AnchorPoint[] = sections.map((sec, idx) => {
        const y = sec.offsetTop + Math.min(120, sec.offsetHeight * 0.25);
        const x = X_PATTERN[idx % X_PATTERN.length];
        return { x, y };
      });

      // Build smooth continuous cubic Bezier curve through all section anchors
      let d = `M ${points[0].x} ${Math.max(40, points[0].y - 120)}`;
      d += ` L ${points[0].x} ${points[0].y}`;

      for (let i = 0; i < points.length - 1; i++) {
        const curr = points[i];
        const next = points[i + 1];
        const midY = (curr.y + next.y) / 2;
        d += ` C ${curr.x} ${midY}, ${next.x} ${midY}, ${next.x} ${next.y}`;
      }

      const last = points[points.length - 1];
      d += ` C ${last.x} ${last.y + 120}, 600 ${totalH - 120}, 600 ${totalH - 36}`;

      setHeight(totalH);
      setDots(points);
      setPathD(d);
    };

    computePath();

    const ro = new ResizeObserver(() => {
      computePath();
    });
    ro.observe(container);
    window.addEventListener("resize", computePath);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", computePath);
    };
  }, [containerRef]);

  useEffect(() => {
    const pathEl = pathRef.current;
    const container = containerRef.current;
    if (!pathEl || !container || !pathD) return;

    const totalLength = pathEl.getTotalLength();
    if (!totalLength) return;

    if (reducedMotion) {
      pathEl.style.strokeDasharray = "none";
      pathEl.style.strokeDashoffset = "0";
      return;
    }

    pathEl.style.strokeDasharray = `${totalLength}`;
    pathEl.style.strokeDashoffset = `${totalLength * 0.92}`;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        pathEl,
        { strokeDashoffset: totalLength * 0.92 },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [pathD, reducedMotion, containerRef]);

  if (!height || !pathD) return null;

  return (
    <div
      aria-hidden="true"
      className="hidden md:block pointer-events-none absolute inset-x-0 top-0 z-[2] opacity-50 overflow-hidden"
      style={{ height }}
    >
      <svg
        ref={svgRef}
        width="100%"
        height={height}
        viewBox={`0 0 ${VIEWBOX_WIDTH} ${height}`}
        preserveAspectRatio="none"
        className="block w-full h-full"
      >
        <path
          ref={pathRef}
          d={pathD}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {dots.map((pt, idx) => (
        <span
          key={idx}
          className="absolute w-2 h-2 rounded-full bg-[var(--primary)] -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${(pt.x / VIEWBOX_WIDTH) * 100}%`,
            top: `${pt.y}px`,
          }}
        />
      ))}
    </div>
  );
}
