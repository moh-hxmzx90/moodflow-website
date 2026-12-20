import type { Metadata } from "next";
import { readLegalMarkdown } from "@/lib/legalDocs";
import { LegalMarkdownView } from "@/components/LegalMarkdownView";

export const metadata: Metadata = {
  title: "Privacy Policy — MoodFlow",
  description: "MoodFlow Privacy Policy.",
};

export default function PrivacyPolicyPage() {
  const { content } = readLegalMarkdown("privacy-policy.md");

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
