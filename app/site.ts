export const SITE_URL = "https://www.hodawellnessgroup.com";
export const SITE_NAME = "HODA Wellness Group";
export const PHONE = "+1-214-284-8223";
export const EMAIL = "info@hodawellnessgroup.com";
export const AREAS_SERVED = ["Plano", "Frisco", "Allen", "Richardson", "McKinney", "Rockwall", "Carrollton", "Dallas"];

/** Pages listed in the sitemap. Add new pages here. */
export const SITE_PAGES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/programs", priority: 0.9 },
  { path: "/metabolic-health", priority: 0.8 },
  { path: "/health-assessment", priority: 0.8 },
  { path: "/glp1-support", priority: 0.8 },
  { path: "/menopause-wellness", priority: 0.8 },
  { path: "/stress-nervous-system", priority: 0.8 },
  { path: "/testimonials", priority: 0.6 },
];

/** Safely embed JSON-LD in a <script> tag. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
