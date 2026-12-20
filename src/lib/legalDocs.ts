import fs from "node:fs";
import path from "node:path";

type LegalFilename = "privacy-policy.md" | "terms-and-conditions.md";

/**
 * Reads legal markdown at build time from `/assets` (with `/public/assets` and `/content` fallbacks).
 * Uses statically scoped paths so Next.js / Turbopack traces only those folders.
 */
export function readLegalMarkdown(filename: LegalFilename): {
  content: string;
  resolvedPath: string;
} {
  const candidates =
    filename === "privacy-policy.md"
      ? [
          path.join(process.cwd(), "assets", "privacy-policy.md"),
          path.join(process.cwd(), "public", "assets", "privacy-policy.md"),
          path.join(process.cwd(), "content", "privacy-policy.md"),
        ]
      : [
          path.join(process.cwd(), "assets", "terms-and-conditions.md"),
          path.join(process.cwd(), "public", "assets", "terms-and-conditions.md"),
          path.join(process.cwd(), "content", "terms-and-conditions.md"),
        ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return {
        content: fs.readFileSync(candidate, "utf8"),
        resolvedPath: candidate,
      };
    }
  }

  throw new Error(
    `Could not find ${filename} in /assets, /public/assets, or /content.`
  );
}
