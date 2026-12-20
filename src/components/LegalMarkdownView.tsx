import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Reveal } from "./Reveal";

function isSafeHref(href?: string): boolean {
  if (!href) return false;
  const trimmed = href.trim().toLowerCase();
  return (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("/") ||
    trimmed.startsWith("#")
  );
}

export function LegalMarkdownView({ markdown }: { markdown: string }) {
  return (
    <div className="max-w-[680px] mx-auto">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <Reveal variant="headline">
              <h1 className="h2-editorial text-[var(--text)] mb-6">
                {children}
              </h1>
            </Reveal>
          ),
          h2: ({ children }) => (
            <Reveal variant="headline">
              <h2 className="font-serif-display font-medium text-[24px] sm:text-[28px] leading-[1.2] tracking-[-0.015em] text-[var(--text)] mt-10 mb-4">
                {children}
              </h2>
            </Reveal>
          ),
          h3: ({ children }) => (
            <h3 className="font-serif-display font-medium text-[20px] sm:text-[22px] leading-[1.25] text-[var(--text)] mt-7 mb-3">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-2)] my-4">
              {children}
            </p>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-[var(--text)]">
              {children}
            </strong>
          ),
          em: ({ children }) => (
            <em className="italic text-[var(--text)]">{children}</em>
          ),
          ul: ({ children }) => (
            <ul className="list-disc pl-6 space-y-2.5 my-4 text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-2)] marker:text-[var(--primary)]">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal pl-6 space-y-2.5 my-4 text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-2)] marker:text-[var(--primary)]">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="pl-1">{children}</li>,
          hr: () => (
            <hr className="border-0 border-t border-[var(--border)] my-8" />
          ),
          a: ({ href, children }) => {
            if (!isSafeHref(href)) {
              return <span>{children}</span>;
            }
            const isExternal =
              href!.startsWith("http://") || href!.startsWith("https://");
            return (
              <a
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="text-[var(--text)] underline underline-offset-4 hover:text-[var(--primary)] transition-colors"
              >
                {children}
              </a>
            );
          },
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
