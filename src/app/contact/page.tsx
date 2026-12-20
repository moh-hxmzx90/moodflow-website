import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact — MoodFlow",
  description: "Get in touch with the MoodFlow team.",
};

export default function ContactPage() {
  return (
    <main
      id="main-content"
      className="flex-1 bg-[var(--bg)] pt-[136px] pb-24 theme-surface"
    >
      <div className="container-editorial">
        <div className="max-w-[600px] mx-auto">
          <Reveal variant="headline">
            <p className="eyebrow text-[var(--text-aa-muted)]">CONTACT</p>
            <h1 className="h2-editorial text-[var(--text)] mt-4">Say hello</h1>
          </Reveal>
          <p className="body-l text-[var(--text-2)] mt-4">
            Questions about MoodFlow, privacy, or early testing? Write here or
            email{" "}
            <a
              href="mailto:mohhamz661@gmail.com"
              className="text-[var(--text)] underline underline-offset-4 hover:text-[var(--primary)] transition-colors"
            >
              mohhamz661@gmail.com
            </a>
            .
          </p>
          <p className="mt-2 text-[16px] text-[var(--text-aa-muted)]">
            I usually reply within 1-2 days.
          </p>

          <div className="mt-10 rounded-[24px] bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8 theme-surface">
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}
