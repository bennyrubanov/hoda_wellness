import type { MetadataRoute } from "next";
import { SITE_PAGES, SITE_URL } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_PAGES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
