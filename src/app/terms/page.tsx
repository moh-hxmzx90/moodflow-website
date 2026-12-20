import type { Metadata } from "next";
import { readLegalMarkdown } from "@/lib/legalDocs";
import { LegalMarkdownView } from "@/components/LegalMarkdownView";

export const metadata: Metadata = {
  title: "Terms and Conditions — MoodFlow",
  description: "MoodFlow Terms and Conditions.",
};

export default function TermsPage() {
  const { content } = readLegalMarkdown("terms-and-conditions.md");

  return (
    <main
      id="main-content"
      className="flex-1 bg-[var(--bg)] pt-[136px] pb-24 theme-surface"
    >
      <article className="container-editorial">
        <LegalMarkdownView markdown={content} />
      </article>
    </main>
  );
}
