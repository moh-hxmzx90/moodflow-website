"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Reveal } from "../Reveal";

const CIRCLE_NODES = [
  {
    id: "n1",
    cx: 350,
    cy: 78,
    label: "Mood only",
    chipX: 256,
    chipY: 96,
    name: "Maya",
    color: "#92977B",
    path: "M 180 175 Q 250 118 350 78",
  },
  {
    id: "n2",
    cx: 378,
    cy: 214,
    label: "Selected entries",
    chipX: 248,
    chipY: 212,
    name: "Sam",
    color: "#C89B61",
    path: "M 180 175 Q 280 212 378 214",
  },
  {
    id: "n3",
    cx: 120,
    cy: 298,
    label: "Entire diary",
    chipX: 52,
    chipY: 236,
    name: "Partner",
    color: "#C18A86",
    path: "M 180 175 Q 138 238 120 298",
  },
  {
    id: "n4",
    cx: 72,
    cy: 72,
    label: "Mood only",
    chipX: 58,
    chipY: 126,
    name: "Sister",
    color: "#B79565",
    path: "M 180 175 Q 112 132 72 72",
  },
];

// Portrait 320x380 mobile nodes so all text stays >= 11px effective size on 360px screens
const MOBILE_NODES = [
  {
    id: "m1",
    cx: 78,
    cy: 64,
    name: "Maya",
    label: "Mood only",
    chipX: 24,
    chipY: 108,
    chipW: 92,
    color: "#92977B",
    path: "M 160 192 Q 112 134 78 64",
  },
  {
    id: "m2",
    cx: 242,
    cy: 84,
    name: "Sam",
    label: "Selected entries",
    chipX: 162,
    chipY: 124,
    chipW: 126,
    color: "#C89B61",
    path: "M 160 192 Q 204 142 242 84",
  },
  {
    id: "m3",
    cx: 228,
    cy: 304,
    name: "Partner",
    label: "Entire diary",
    chipX: 170,
    chipY: 242,
    chipW: 102,
    color: "#C18A86",
    path: "M 160 192 Q 198 248 228 304",
  },
];

export function YourCircleSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <section
      aria-labelledby="circle-heading"
      data-mood="rose"
      data-mood-key="circle"
      className="bg-[var(--bg)] section-pad theme-surface"
    >
      <div className="container-editorial relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left cols 1-6 */}
          <div className="lg:col-span-6">
            <Reveal variant="headline">
              <p className="eyebrow text-[var(--primary)]">YOUR CIRCLE</p>
              <h2
                id="circle-heading"
                className="h2-editorial text-[var(--text)] mt-4"
              >
                Not every feeling needs a long{" "}
                <span className="italic text-[var(--primary)]">explanation.</span>
              </h2>
            </Reveal>
            <Reveal variant="body">
              <p className="body-l text-[var(--text-2)] mt-6 max-w-[48ch]">
                Connect with the people you trust. Share a mood. Send a voice
                note. Let them understand a little more, without making your
                private life public.
              </p>
            </Reveal>
          </div>

          {/* Right cols 7-12: Constellation illustration */}
          <div
            ref={ref}
            className="lg:col-start-7 lg:col-span-6 flex justify-center"
          >
            <Reveal variant="media" className="w-full max-w-[460px]">
              <div className="relative w-full aspect-[320/380] md:aspect-[460/360] rounded-[32px] bg-[var(--surface)] border border-[var(--border)] p-4 theme-surface">
                {/* Mobile portrait constellation (< 768px) with readable >= 11px labels */}
                <svg
                  viewBox="0 0 320 380"
                  className="md:hidden w-full h-full overflow-visible"
                  role="img"
                  aria-label="Illustration of your private circle with separate permission levels: Mood only, Selected entries, Entire diary"
                >
                  {MOBILE_NODES.map((node, idx) => (
                    <g key={node.id}>
                      <motion.path
                        d={node.path}
                        fill="none"
                        stroke="var(--primary)"
                        strokeWidth="1.75"
                        strokeOpacity="0.6"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0.2 }}
                        animate={
                          inView
                            ? { pathLength: 1, opacity: 0.65 }
                            : { pathLength: 0, opacity: 0.2 }
                        }
                        transition={{
                          duration: 0.9,
                          delay: idx * 0.14,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />

                      <motion.g
                        initial={{ scale: 0.75, opacity: 0 }}
                        animate={
                          inView
                            ? { scale: [0.75, 1.06, 1], opacity: 1 }
                            : { scale: 0.75, opacity: 0 }
                        }
                        transition={{
                          duration: 0.7,
                          delay: 0.3 + idx * 0.12,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
                      >
                        <circle
                          cx={node.cx}
                          cy={node.cy}
                          r="20"
                          fill="var(--bg)"
                          stroke={node.color}
                          strokeWidth="1.5"
                        />
                        <circle
                          cx={node.cx}
                          cy={node.cy}
                          r="5.5"
                          fill={node.color}
                        />
                        <text
                          x={node.cx}
                          y={node.cy + 36}
                          textAnchor="middle"
                          className="fill-[var(--text)] text-[14px] font-medium"
                        >
                          {node.name}
                        </text>
                      </motion.g>

                      <motion.g
                        initial={{ opacity: 0, y: 6 }}
                        animate={
                          inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }
                        }
                        transition={{
                          duration: 0.5,
                          delay: 0.5 + idx * 0.12,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <rect
                          x={node.chipX}
                          y={node.chipY}
                          width={node.chipW}
                          height="28"
                          rx="14"
                          fill="var(--bg)"
                          stroke="var(--border)"
                          strokeWidth="1"
                        />
                        <text
                          x={node.chipX + node.chipW / 2}
                          y={node.chipY + 18.5}
                          textAnchor="middle"
                          className="fill-[var(--text-aa-muted)] text-[13px] font-medium"
                        >
                          {node.label}
                        </text>
                      </motion.g>
                    </g>
                  ))}

                  <motion.g
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={
                      inView
                        ? { scale: [0.95, 1.07, 1], opacity: 1 }
                        : { scale: 0.85, opacity: 0 }
                    }
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: "160px 192px" }}
                  >
                    <circle
                      cx="160"
                      cy="192"
                      r="36"
                      fill="var(--primary)"
                      fillOpacity="0.14"
                    />
                    <circle cx="160" cy="192" r="24" fill="var(--primary)" />
                    <text
                      x="160"
                      y="197"
                      textAnchor="middle"
                      className="fill-[var(--on-primary)] text-[14px] font-semibold"
                    >
                      You
                    </text>
                  </motion.g>
                </svg>

                {/* Tablet/Desktop constellation (>= 768px, unchanged) */}
                <svg
                  viewBox="0 0 440 350"
                  className="hidden md:block w-full h-full overflow-visible"
                  role="img"
                  aria-label="Illustration of your private circle with separate permission levels: Mood only, Selected entries, Entire diary"
                >
                  {CIRCLE_NODES.map((node, idx) => (
                    <g key={node.id}>
                      <motion.path
                        d={node.path}
                        fill="none"
                        stroke="var(--primary)"
                        strokeWidth="1.75"
                        strokeOpacity="0.6"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0.2 }}
                        animate={
                          inView
                            ? { pathLength: 1, opacity: 0.65 }
                            : { pathLength: 0, opacity: 0.2 }
                        }
                        transition={{
                          duration: 0.9,
                          delay: idx * 0.14,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />

                      <motion.g
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={
                          inView
                            ? { scale: [0.7, 1.08, 1], opacity: 1 }
                            : { scale: 0.7, opacity: 0 }
                        }
                        transition={{
                          duration: 0.7,
                          delay: 0.35 + idx * 0.14,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
                      >
                        <circle
                          cx={node.cx}
                          cy={node.cy}
                          r="20"
                          fill="var(--bg)"
                          stroke={node.color}
                          strokeWidth="1.5"
                        />
                        <circle
                          cx={node.cx}
                          cy={node.cy}
                          r="5.5"
                          fill={node.color}
                        />
                        <text
                          x={node.cx}
                          y={node.cy + 34}
                          textAnchor="middle"
                          className="fill-[var(--text)] text-[12px] font-medium"
                        >
                          {node.name}
                        </text>
                      </motion.g>

                      <motion.g
                        initial={{ opacity: 0, y: 6 }}
                        animate={
                          inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }
                        }
                        transition={{
                          duration: 0.5,
                          delay: 0.55 + idx * 0.12,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <rect
                          x={node.chipX}
                          y={node.chipY}
                          width={
                            node.label === "Selected entries"
                              ? 106
                              : node.label === "Entire diary"
                              ? 86
                              : 76
                          }
                          height="24"
                          rx="12"
                          fill="var(--bg)"
                          stroke="var(--border)"
                          strokeWidth="1"
                        />
                        <text
                          x={
                            node.chipX +
                            (node.label === "Selected entries"
                              ? 53
                              : node.label === "Entire diary"
                              ? 43
                              : 38)
                          }
                          y={node.chipY + 15.5}
                          textAnchor="middle"
                          className="fill-[var(--text-aa-muted)] text-[11px] font-medium"
                        >
                          {node.label}
                        </text>
                      </motion.g>
                    </g>
                  ))}

                  <motion.g
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={
                      inView
                        ? { scale: [0.95, 1.07, 1], opacity: 1 }
                        : { scale: 0.85, opacity: 0 }
                    }
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: "180px 175px" }}
                  >
                    <circle
                      cx="180"
                      cy="175"
                      r="34"
                      fill="var(--primary)"
                      fillOpacity="0.14"
                    />
                    <circle cx="180" cy="175" r="22" fill="var(--primary)" />
                    <text
                      x="180"
                      y="179"
                      textAnchor="middle"
                      className="fill-[var(--on-primary)] text-[12px] font-semibold"
                    >
                      You
                    </text>
                  </motion.g>
                </svg>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
