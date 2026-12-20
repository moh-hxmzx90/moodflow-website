/**
 * Derives the site's base URL from deployment environment variables (e.g. Vercel)
 * with a fallback to http://localhost:3000 in local development.
 *
 * Note: A custom site address can be added later through one optional environment
 * variable (SITE_URL), without requiring it for builds or deployments.
 */
export function getSiteUrl(): string {
  const customUrl = process.env.SITE_URL?.trim();
  if (customUrl) {
    return customUrl.startsWith("http")
      ? customUrl.replace(/\/$/, "")
      : `https://${customUrl.replace(/\/$/, "")}`;
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/\/$/, "")}`;
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/\/$/, "")}`;
  }

  return "http://localhost:3000";
}
