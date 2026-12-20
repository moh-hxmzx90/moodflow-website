"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MagneticButton } from "./MagneticButton";

export type WaitlistStatus =
  | "idle"
  | "loading"
  | "success"
  | "already-registered"
  | "error";

interface WaitlistFormProps {
  source?: "hero" | "final-cta" | "nav-modal";
  variant?: "compact" | "full";
  autoFocusInput?: boolean;
  onSuccessChange?: (succeeded: boolean) => void;
  className?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function CalmSpinner() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      className="animate-spin"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="2"
      />
      <path
        d="M12 3a9 9 0 0 1 9 9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WaitlistForm({
  source = "final-cta",
  variant = "full",
  autoFocusInput = false,
  onSuccessChange,
  className = "",
}: WaitlistFormProps) {
  const inputId = useId();
  const feedbackId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const startedAtRef = useRef<number>(0);

  const [email, setEmail] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<WaitlistStatus>("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    startedAtRef.current = Date.now();
    if (autoFocusInput) {
      inputRef.current?.focus();
    }
  }, [autoFocusInput]);

  useEffect(() => {
    onSuccessChange?.(status === "success");
  }, [status, onSuccessChange]);

  const getRealtimeValidationError = (val: string): string | null => {
    const trimmed = val.trim();
    if (!trimmed) return "Please enter your email address.";
    if (trimmed.length > 254) return "Email address is too long.";
    if (!EMAIL_RE.test(trimmed)) return "Please enter a valid email address.";
    return null;
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVal = e.target.value;
    setEmail(nextVal);
    if (touched || status === "error" || status === "already-registered") {
      const err = getRealtimeValidationError(nextVal);
      if (err) {
        setStatus("error");
        setMessage(err);
      } else {
        setStatus("idle");
        setMessage("");
      }
    }
  };

  const handleBlur = () => {
    if (!email.trim()) return;
    setTouched(true);
    const err = getRealtimeValidationError(email);
    if (err) {
      setStatus("error");
      setMessage(err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);

    const validationError = getRealtimeValidationError(email);
    if (validationError) {
      setStatus("error");
      setMessage(validationError);
      inputRef.current?.focus();
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          source,
          company,
          startedAt: startedAtRef.current || undefined,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        alreadyRegistered?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.success) {
        setStatus("error");
        setMessage(
          data.error || "Something went wrong. Please try again in a moment."
        );
        inputRef.current?.focus();
        return;
      }

      if (data.alreadyRegistered) {
        setStatus("already-registered");
        setMessage(data.message || "You're already on the list.");
        return;
      }

      setStatus("success");
      setMessage(data.message || "You're in. Talk soon.");
      window.setTimeout(() => {
        successRef.current?.focus();
      }, 60);
    } catch {
      setStatus("error");
      setMessage("Could not reach the server. Please try again.");
      inputRef.current?.focus();
    }
  };

  const isCompact = variant === "compact";

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="waitlist-success"
            ref={successRef}
            tabIndex={-1}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={`flex ${
              isCompact
                ? "items-center gap-4 rounded-[20px] bg-[var(--surface)] border border-[var(--border)] px-5 py-4"
                : "flex-col items-center gap-4 text-center"
            } focus:outline-none`}
          >
            <svg
              width={isCompact ? "56" : "96"}
              height={isCompact ? "30" : "52"}
              viewBox="0 0 120 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-[var(--primary)] shrink-0"
              aria-hidden="true"
            >
              <motion.path
                d="M 48 26 C 42 16, 14 14, 14 32 C 14 50, 44 52, 60 32 C 76 12, 106 14, 106 32 C 106 50, 76 52, 60 32 C 53 23, 50 28, 48 26 Z"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <div>
              <p className="font-serif-display text-[22px] text-[var(--text)] leading-[1.2]">
                {message}
              </p>
              <p className="text-[14px] text-[var(--text-aa-muted)] mt-1">
                We&apos;ll email{" "}
                <span className="text-[var(--text)] font-medium">
                  {email.trim()}
                </span>{" "}
                once when MoodFlow launches.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="waitlist-form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Honeypot field hidden from users and screen readers */}
            <div
              aria-hidden="true"
              className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden"
            >
              <label htmlFor={`${inputId}-company`}>Company</label>
              <input
                id={`${inputId}-company`}
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <label htmlFor={inputId} className="sr-only">
                Email address
              </label>
              <input
                ref={inputRef}
                id={inputId}
                type="email"
                name="email"
                autoComplete="email"
                required
                disabled={status === "loading"}
                value={email}
                onChange={handleEmailChange}
                onBlur={handleBlur}
                placeholder="you@example.com"
                aria-invalid={status === "error"}
                aria-describedby={message ? feedbackId : undefined}
                className={`flex-none sm:flex-1 w-full sm:w-auto box-border h-[56px] min-h-[56px] sm:min-h-0 py-0 px-[20px] leading-normal text-[16px] bg-[var(--surface)] border text-[var(--text)] placeholder:text-[var(--text-2)] sm:placeholder:text-[var(--text-aa-muted)]/75 focus:border-[var(--primary)] transition-colors disabled:opacity-65 ${
                  isCompact
                    ? "rounded-[20px] sm:rounded-full sm:h-[52px]"
                    : "rounded-[20px] sm:h-[60px]"
                } ${
                  status === "error"
                    ? "border-[#B96E59]"
                    : "border-[var(--border)]"
                }`}
              />

              <MagneticButton
                type="submit"
                variant="primary"
                disabled={status === "loading"}
                className={`w-full sm:w-auto !h-[56px] shrink-0 min-h-[44px] ${
                  isCompact
                    ? "sm:!h-[52px] sm:!px-6"
                    : "sm:!h-[60px] sm:!px-7"
                }`}
              >
                {status === "loading" ? (
                  <span className="inline-flex items-center gap-2">
                    <CalmSpinner />
                    <span>Joining</span>
                  </span>
                ) : (
                  "Join the waitlist"
                )}
              </MagneticButton>
            </div>

            <div
              id={feedbackId}
              aria-live="polite"
              aria-atomic="true"
              className="min-h-[22px] mt-2.5"
            >
              {message && (
                <p
                  role={status === "error" ? "alert" : "status"}
                  className={`text-[14px] ${
                    status === "error"
                      ? "text-[#B96E59] font-medium"
                      : status === "already-registered"
                      ? "text-[var(--primary)] font-medium"
                      : "text-[var(--text-2)]"
                  }`}
                >
                  {message}
                </p>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
