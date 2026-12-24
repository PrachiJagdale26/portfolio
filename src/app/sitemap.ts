import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { getNavItems } from "@/lib/sections";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = getNavItems().map((n) => n.href);
  const work = projects.map((p) => `/work/${p.slug}/`);
  return [...pages, ...work].map((path) => ({ url: `${site.url}${path}` }));
}
