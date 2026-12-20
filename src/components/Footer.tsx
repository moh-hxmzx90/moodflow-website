import React from "react";
import Link from "next/link";
import { InstagramLineIcon, MoodFlowLogo } from "./Icons";

export function Footer() {
  return (
    <footer className="relative z-10 bg-[var(--cocoa-bg)] text-[#F5EDE5] pt-20 pb-[max(3rem,env(safe-area-inset-bottom))] border-t border-[#5E473D]">
      <div className="container-editorial">
        {/* Top row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-14 border-b border-[#F5EDE5]/15">
          <Link
            href="/"
            className="inline-flex items-center gap-3 min-h-[44px] text-[#F5EDE5] hover:opacity-90 transition-opacity"
          >
            <MoodFlowLogo
              width={54}
              height={30}
              className="text-[#C58A82]"
              ariaLabel="MoodFlow logo"
            />
            <span className="text-[24px] font-semibold tracking-[-0.015em]">
              MoodFlow
            </span>
          </Link>

          <p className="font-serif-display text-[24px] sm:text-[28px] leading-[1.2] text-[#F5EDE5] max-w-[26ch] md:text-right">
            Your feelings. Your memories. Your{" "}
            <span className="italic text-[#D8B9A8]">private space.</span>
          </p>
        </div>

        {/* Middle link columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 py-14">
          <div>
            <p className="eyebrow text-[#D8B9A8] mb-4">Product</p>
            <ul className="space-y-1 text-[16px] text-[#F5EDE5]/85">
              <li>
                <Link
                  href="/#story"
                  className="inline-flex items-center min-h-[44px] hover:text-[#F5EDE5] transition-colors"
                >
                  Story
                </Link>
              </li>
              <li>
                <Link
                  href="/#features"
                  className="inline-flex items-center min-h-[44px] hover:text-[#F5EDE5] transition-colors"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/#privacy"
                  className="inline-flex items-center min-h-[44px] hover:text-[#F5EDE5] transition-colors"
                >
                  Privacy
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="inline-flex items-center min-h-[44px] hover:text-[#F5EDE5] transition-colors"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-[#D8B9A8] mb-4">Company</p>
            <ul className="space-y-1 text-[16px] text-[#F5EDE5]/85">
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center min-h-[44px] hover:text-[#F5EDE5] transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li className="min-h-[44px] inline-flex items-center">
                <span className="text-[#D8B9A8]/80 text-[14px]">
                  Google Play, coming soon
                </span>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <p className="eyebrow text-[#D8B9A8] mb-4">Legal</p>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-1 sm:block sm:space-y-1 text-[16px] text-[#F5EDE5]/85">
              <li>
                <Link
                  href="/privacy"
                  className="inline-flex items-center min-h-[44px] hover:text-[#F5EDE5] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="inline-flex items-center min-h-[44px] hover:text-[#F5EDE5] transition-colors"
                >
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 border-t border-[#F5EDE5]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-[#D8B9A8]">
            <span>© 2026 MoodFlow</span>
            <span>Made with care.</span>
          </div>

          <a
            href="https://instagram.com/moodflow.offical"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="MoodFlow on Instagram (@moodflow.offical)"
            className="inline-flex items-center gap-2 min-h-[44px] text-[13px] text-[#D8B9A8] hover:text-[#F5EDE5] transition-colors"
          >
            <InstagramLineIcon size={18} />
            <span>@moodflow.offical</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
