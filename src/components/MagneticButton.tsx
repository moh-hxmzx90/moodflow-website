"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "./Icons";

interface MagneticButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  showArrow?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  variant = "primary",
  href,
  target,
  rel,
  onClick,
  type = "button",
  disabled = false,
  className = "",
  showArrow = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (disabled) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    // Max 6px magnetic pull toward cursor
    setOffset({
      x: Math.max(-6, Math.min(6, relX * 12)),
      y: Math.max(-6, Math.min(6, relY * 12)),
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    variant === "primary"
      ? "relative overflow-hidden inline-flex items-center justify-center gap-2.5 h-[52px] px-[28px] rounded-full font-semibold text-[15px] tracking-[-0.005em] text-[var(--on-primary)] bg-[var(--primary)] hover:bg-[var(--primary-pressed)] disabled:opacity-60 disabled:cursor-not-allowed select-none"
      : "group relative inline-flex items-center justify-center gap-2.5 h-[52px] px-[26px] rounded-full font-medium text-[15px] text-[var(--text)] border border-[var(--anchor)]/50 dark:border-[var(--text-2)]/45 bg-transparent hover:border-[var(--text)] select-none";

  const combinedClass = `${baseStyles} ${className}`;

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: hovered
      ? "transform 180ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms cubic-bezier(0.22, 1, 0.36, 1)"
      : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms cubic-bezier(0.22, 1, 0.36, 1)",
  };

  const content = (
    <>
      {variant === "primary" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out"
          style={{
            transform: hovered ? "translateX(120%)" : "translateX(-120%)",
          }}
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        {showArrow && (
          <ArrowRightIcon
            className={`transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              hovered ? "translate-x-1" : "translate-x-0"
            }`}
          />
        )}
      </span>
    </>
  );

  if (href) {
    const isExternal =
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:");

    if (isExternal) {
      return (
        <a
          href={href}
          target={target}
          rel={rel}
          ref={ref as React.RefObject<HTMLAnchorElement>}
          onClick={onClick}
          onMouseEnter={() => setHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={combinedClass}
          style={style}
          aria-label={ariaLabel}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        href={href}
        ref={ref as React.RefObject<HTMLAnchorElement>}
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={combinedClass}
        style={style}
        aria-label={ariaLabel}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      ref={ref as React.RefObject<HTMLButtonElement>}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={combinedClass}
      style={style}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
