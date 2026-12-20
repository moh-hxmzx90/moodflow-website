"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { MoodFlowLogo, MoonIcon, SunIcon } from "./Icons";
import { useTheme } from "./ThemeProvider";
import { MagneticButton } from "./MagneticButton";
import { WaitlistForm } from "./WaitlistForm";

const NAV_LINKS = [
  { label: "Story", href: "/#story" },
  { label: "Features", href: "/#features" },
  { label: "Privacy", href: "/#privacy" },
  { label: "FAQ", href: "/#faq" },
];

function useFocusTrap(
  active: boolean,
  containerRef: React.RefObject<HTMLElement | null>,
  onClose: () => void
) {
  useEffect(() => {
    if (!active) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    const container = containerRef.current;

    const getFocusable = () => {
      if (!container) return [];
      return Array.from(
        container.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
    };

    const focusTimer = window.setTimeout(() => {
      const items = getFocusable();
      items[0]?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = getFocusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      prevFocused?.focus?.();
    };
  }, [active, containerRef, onClose]);
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const mobileSheetRef = useRef<HTMLDivElement>(null);
  const waitlistModalRef = useRef<HTMLDivElement>(null);
  const { theme, toggleTheme, mounted } = useTheme();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen || waitlistOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, waitlistOpen]);

  useFocusTrap(mobileOpen, mobileSheetRef, () => setMobileOpen(false));
  useFocusTrap(waitlistOpen, waitlistModalRef, () => setWaitlistOpen(false));

  const handleHashNav = (
    e: React.MouseEvent<HTMLElement>,
    href: string
  ) => {
    setMobileOpen(false);
    if (pathname === "/" && href.startsWith("/#")) {
      const id = href.slice(2);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        const lenis = (
          window as unknown as {
            __moodflowLenis?: {
              scrollTo: (el: HTMLElement, opts?: { offset?: number }) => void;
            };
          }
        ).__moodflowLenis;
        if (lenis) {
          lenis.scrollTo(target, { offset: -72 });
        } else {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  };

  const openWaitlistModal = () => {
    setMobileOpen(false);
    setWaitlistOpen(true);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 min-h-[72px] pt-[env(safe-area-inset-top)] transition-[background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "bg-[var(--surface-nav)] border-b border-[var(--border)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="container-editorial h-[72px] flex items-center justify-between gap-2 min-[400px]:gap-4">
          {/* Left: Logo mark + wordmark */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-[400px]:gap-2.5 min-h-[44px] text-[var(--text)] hover:opacity-85 transition-opacity shrink-0"
            aria-label="MoodFlow home"
          >
            <MoodFlowLogo
              width={40}
              height={22}
              className="text-[var(--primary)] w-[34px] min-[400px]:w-[40px] h-auto"
              ariaLabel="MoodFlow logo"
            />
            <span className="font-semibold text-[16px] min-[400px]:text-[18px] tracking-[-0.015em]">
              MoodFlow
            </span>
          </Link>

          {/* Desktop center/right links + actions */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleHashNav(e, item.href)}
                    className="inline-flex items-center min-h-[44px] text-[15px] font-medium text-[var(--text-2)] hover:text-[var(--text)] transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3 pl-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  mounted && theme === "dark"
                    ? "Switch to light theme"
                    : "Switch to dark theme"
                }
                className="w-11 h-11 rounded-full inline-flex items-center justify-center text-[var(--text)] hover:bg-[var(--surface-subtle)] transition-colors duration-200 cursor-pointer"
              >
                {mounted && theme === "dark" ? (
                  <SunIcon size={18} />
                ) : (
                  <MoonIcon size={18} />
                )}
              </button>

              <MagneticButton
                type="button"
                onClick={openWaitlistModal}
                className="!h-[44px] !px-5 !text-[14px]"
              >
                Join the waitlist
              </MagneticButton>
            </div>
          </nav>

          {/* Mobile actions: Join + Theme toggle + Hamburger */}
          <div className="flex md:hidden items-center gap-1 min-[400px]:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted && theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
              className="w-11 h-11 rounded-full inline-flex items-center justify-center text-[var(--text)] hover:bg-[var(--surface-subtle)] transition-colors"
            >
              {mounted && theme === "dark" ? (
                <SunIcon size={17} />
              ) : (
                <MoonIcon size={17} />
              )}
            </button>

            <button
              type="button"
              onClick={openWaitlistModal}
              className="inline-flex items-center justify-center min-h-[44px] px-3 min-[400px]:px-4 rounded-full text-[13px] font-semibold bg-[var(--primary)] text-[var(--on-primary)] hover:bg-[var(--primary-pressed)] transition-colors whitespace-nowrap"
            >
              Join
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-sheet"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="w-11 h-11 rounded-full inline-flex flex-col items-center justify-center gap-1.5 text-[var(--text)]"
            >
              <span
                className={`block w-5 h-[1.5px] bg-current rounded-full transition-transform duration-300 ${
                  mobileOpen ? "translate-y-[3.75px] rotate-45" : ""
                }`}
              />
              <span
                className={`block w-5 h-[1.5px] bg-current rounded-full transition-transform duration-300 ${
                  mobileOpen ? "-translate-y-[3.75px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen sheet in --bg with large Lora links and focus trap */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={mobileSheetRef}
            id="mobile-nav-sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[var(--bg)] pt-[calc(96px+env(safe-area-inset-top))] pb-[max(2.5rem,env(safe-area-inset-bottom))] px-6 flex flex-col justify-between md:hidden"
          >
            <nav aria-label="Mobile navigation links" className="mt-6">
              <ul className="flex flex-col gap-5">
                {NAV_LINKS.map((item, idx) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.08 + idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => handleHashNav(e, item.href)}
                      className="font-serif-display text-[38px] leading-[1.15] text-[var(--text)] hover:text-[var(--primary)] transition-colors block py-2 min-h-[44px]"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="border-t border-[var(--border)] pt-6 flex flex-col gap-4"
            >
              <button
                type="button"
                onClick={openWaitlistModal}
                className="w-full h-[52px] rounded-full bg-[var(--primary)] text-[var(--on-primary)] font-semibold text-[15px] inline-flex items-center justify-center"
              >
                Join the waitlist
              </button>
              <div className="flex items-center justify-between text-[13px] text-[var(--text-aa-muted)]">
                <span>Google Play, coming soon</span>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="underline underline-offset-4 min-h-[44px] inline-flex items-center"
                >
                  Contact
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nav "Join the waitlist" modal */}
      <AnimatePresence>
        {waitlistOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setWaitlistOpen(false)}
            className="fixed inset-0 z-[80] bg-[#211916]/60 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              ref={waitlistModalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="nav-waitlist-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[520px] rounded-[28px] bg-[var(--bg)] border border-[var(--border)] p-6 sm:p-8 shadow-[var(--shadow-soft)] relative"
            >
              <button
                type="button"
                onClick={() => setWaitlistOpen(false)}
                aria-label="Close waitlist dialog"
                className="absolute top-4 right-4 w-11 h-11 rounded-full inline-flex items-center justify-center text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>

              <p className="eyebrow text-[var(--text-aa-muted)]">WAITLIST</p>
              <h2
                id="nav-waitlist-title"
                className="h3-editorial text-[var(--text)] mt-3"
              >
                Join the{" "}
                <span className="italic text-[var(--primary)]">waitlist.</span>
              </h2>
              <p className="text-[16px] text-[var(--text-2)] mt-2 mb-6 max-w-[40ch]">
                One email when MoodFlow arrives on Google Play. Nothing else.
              </p>

              <WaitlistForm
                source="nav-modal"
                variant="compact"
                autoFocusInput
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
