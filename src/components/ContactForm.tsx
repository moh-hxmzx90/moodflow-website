"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { MagneticButton } from "./MagneticButton";

type Status = "idle" | "loading" | "success" | "error";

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

export function ContactForm() {
  const feedbackId = useId();
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const successRef = useRef<HTMLParagraphElement>(null);
  const startedAtRef = useRef<number>(0);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [emailTouched, setEmailTouched] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const validateEmail = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) return "Please enter your email address.";
    if (trimmed.length > 254) return "Email address is too long.";
    if (!EMAIL_RE.test(trimmed)) return "Please enter a valid email address.";
    return null;
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    setEmail(next);
    if (emailTouched) {
      setEmailError(validateEmail(next));
    }
    if (status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailTouched(true);

    if (name.trim().length < 1 || name.trim().length > 100) {
      setStatus("error");
      setFeedback("Please enter your name (100 characters or fewer).");
      nameRef.current?.focus();
      return;
    }

    const eErr = validateEmail(email);
    if (eErr) {
      setEmailError(eErr);
      setStatus("error");
      setFeedback(eErr);
      emailRef.current?.focus();
      return;
    }

    if (message.trim().length < 5 || message.trim().length > 4000) {
      setStatus("error");
      setFeedback("Please write a short message (5 to 4000 characters).");
      messageRef.current?.focus();
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          company,
          startedAt: startedAtRef.current || undefined,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.success) {
        setStatus("error");
        setFeedback(
          data.error || "Please check your entries and try again."
        );
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Message received. Thank you for writing.");
      setName("");
      setEmail("");
      setMessage("");
      setEmailTouched(false);
      setEmailError(null);
      window.setTimeout(() => {
        successRef.current?.focus();
      }, 60);
    } catch {
      setStatus("error");
      setFeedback("Could not reach the server. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden"
      >
        <label htmlFor="contact-company">Company</label>
        <input
          id="contact-company"
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>

      <div>
        <label
          htmlFor="contact-name"
          className="block text-[14px] font-medium text-[var(--text)] mb-2"
        >
          Name
        </label>
        <input
          ref={nameRef}
          id="contact-name"
          name="name"
          type="text"
          required
          maxLength={100}
          disabled={status === "loading"}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (status === "error") {
              setStatus("idle");
              setFeedback("");
            }
          }}
          placeholder="Your name"
          className="w-full h-[52px] px-4 rounded-[12px] bg-[var(--bg)] border border-[var(--border)] text-[16px] text-[var(--text)] placeholder:text-[var(--text-aa-muted)]/70 focus:border-[var(--primary)] transition-colors disabled:opacity-65"
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block text-[14px] font-medium text-[var(--text)] mb-2"
        >
          Email
        </label>
        <input
          ref={emailRef}
          id="contact-email"
          name="email"
          type="email"
          required
          maxLength={254}
          disabled={status === "loading"}
          value={email}
          onChange={handleEmailChange}
          onBlur={() => {
            if (!email.trim()) return;
            setEmailTouched(true);
            setEmailError(validateEmail(email));
          }}
          aria-invalid={Boolean(emailError)}
          placeholder="you@example.com"
          className={`w-full h-[52px] px-4 rounded-[12px] bg-[var(--bg)] border text-[16px] text-[var(--text)] placeholder:text-[var(--text-aa-muted)]/70 focus:border-[var(--primary)] transition-colors disabled:opacity-65 ${
            emailError ? "border-[#B96E59]" : "border-[var(--border)]"
          }`}
        />
        {emailError && (
          <p className="mt-1.5 text-[14px] text-[#B96E59] font-medium">
            {emailError}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[14px] font-medium text-[var(--text)] mb-2"
        >
          Message
        </label>
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          rows={5}
          required
          maxLength={4000}
          disabled={status === "loading"}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (status === "error") {
              setStatus("idle");
              setFeedback("");
            }
          }}
          placeholder="What's on your mind?"
          className="w-full p-4 rounded-[12px] bg-[var(--bg)] border border-[var(--border)] text-[16px] text-[var(--text)] placeholder:text-[var(--text-aa-muted)]/70 focus:border-[var(--primary)] transition-colors resize-y disabled:opacity-65"
        />
      </div>

      <div className="pt-2">
        <MagneticButton
          type="submit"
          variant="primary"
          disabled={status === "loading"}
          className="min-h-[44px]"
        >
          {status === "loading" ? (
            <span className="inline-flex items-center gap-2">
              <CalmSpinner />
              <span>Sending</span>
            </span>
          ) : (
            "Send message"
          )}
        </MagneticButton>
      </div>

      <div
        id={feedbackId}
        aria-live="polite"
        aria-atomic="true"
        className="min-h-[24px]"
      >
        {feedback && (
          <p
            ref={status === "success" ? successRef : undefined}
            tabIndex={status === "success" ? -1 : undefined}
            role={status === "error" ? "alert" : "status"}
            className={`text-[15px] focus:outline-none ${
              status === "error"
                ? "text-[#B96E59] font-medium"
                : "text-[var(--primary)] font-medium"
            }`}
          >
            {feedback}
          </p>
        )}
      </div>
    </form>
  );
}
