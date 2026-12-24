// Placeholder links must never ship as broken links, so anything that still
// looks unfilled is treated as "not set" and rendered inactive.
export function isLive(url: string | undefined | null): url is string {
  if (!url) return false;
  if (url.includes("{{")) return false;
  if (/(^|[/@.])example\.(com|org|net)\b/i.test(url)) return false;
  return true;
}

export function isPlaceholder(text: string | undefined | null): boolean {
  return !text || text.includes("{{");
}

// next/link adds basePath to routes, but files in public/ referenced by plain
// src/href attributes do not get it, so prefix them here for GitHub Pages.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  return `${basePath}${path}`;
}

export function isExternal(url: string): boolean {
  return /^(https?:)?\/\//.test(url) || url.startsWith("mailto:");
}

export function mailto(email: string): string | undefined {
  return isLive(email) ? `mailto:${email}` : undefined;
}
