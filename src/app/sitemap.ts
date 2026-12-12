import type { MetadataRoute } from "next";

/**
 * app/sitemap.ts — replaces the current src/app/sitemap.ts
 *
 * Covers every public page of the site in both locales:
 *   static pages (home, about, blog, courses, projects, contact)
 *   + every published article (/blog/[id])
 *   + every published course and lecture (/courses/[course], /courses/[course]/[lecture])
 *     — these two come from the backend, so they appear automatically once a course is published.
 *
 * Excluded on purpose: /admin/*, /api/*, /blog/seed, and any /blog/<id> that does not exist.
 *
 * Data comes from the backend /api/sitemap endpoint, which returns the published
 * articles (with updated_at), courses and lectures in one call.
 */

const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://the-forge-one.vercel.app"
).replace(/\/+$/, "");

const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL || "https://khaled67.alwaysdata.net"
).replace(/\/+$/, "");

// Regenerate the sitemap at most once an hour, so new articles and courses
// show up without a redeploy.
export const revalidate = 3600;

type ChangeFreq = "daily" | "weekly" | "monthly";

const STATIC_ROUTES: { path: string; changeFrequency: ChangeFreq; priority: number }[] = [
  { path: "", changeFrequency: "daily", priority: 1.0 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/blog", changeFrequency: "daily", priority: 0.8 },
  { path: "/courses", changeFrequency: "weekly", priority: 0.6 },
  { path: "/projects", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
];

/** The site content was last changed on this date; used for pages with no own timestamp. */
const SITE_UPDATED = new Date("2026-12-12T00:00:00.000Z");

function toDate(value?: string | null): Date | undefined {
  if (!value) return undefined;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

/** Decode a slug the API may have double-encoded, then encode it once for the URL. */
function normalizeSlug(value?: string | null): string {
  if (!value) return "";
  let clean = String(value).trim();
  if (clean.startsWith("{") && clean.endsWith("}")) {
    try {
      const parsed = JSON.parse(clean);
      if (parsed && typeof parsed === "object") {
        clean = parsed.en || parsed.ar || Object.values(parsed)[0] || clean;
      }
    } catch {
      // not JSON, keep as is
    }
  }
  try {
    clean = decodeURIComponent(clean);
  } catch {
    // keep as is
  }
  return encodeURIComponent(clean.replace(/[<>:"/\\|?*{}]/g, "").trim());
}

/** One page in both locales, cross-linked with hreflang so Google pairs en/ar. */
function localized(
  path: string,
  changeFrequency: ChangeFreq,
  priority: number,
  lastModified?: Date
): MetadataRoute.Sitemap {
  const en = `${BASE_URL}/en${path}`;
  const ar = `${BASE_URL}/ar${path}`;
  const languages = { en, ar, "x-default": en };
  return [
    { url: en, lastModified: lastModified ?? SITE_UPDATED, changeFrequency, priority, alternates: { languages } },
    { url: ar, lastModified: lastModified ?? SITE_UPDATED, changeFrequency, priority, alternates: { languages } },
  ];
}

type BackendSitemap = {
  articles?: { id: number; updated_at?: string | null }[];
  courses?: { slugs?: { en?: string; ar?: string }; updated_at?: string | null }[];
  lectures?: {
    slugs?: {
      en?: { course_slug?: string; lecture_slug?: string };
      ar?: { course_slug?: string; lecture_slug?: string };
    };
    updated_at?: string | null;
  }[];
};

async function getBackendSitemap(): Promise<BackendSitemap | null> {
  try {
    const res = await fetch(`${API_BASE}/api/sitemap`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return (await res.json()) as BackendSitemap;
  } catch {
    return null;
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  // 1. Static pages
  for (const route of STATIC_ROUTES) {
    entries.push(...localized(route.path, route.changeFrequency, route.priority));
  }

  // 2. Published articles, courses and lectures
  const backend = await getBackendSitemap();

  for (const article of backend?.articles ?? []) {
    entries.push(...localized(`/blog/${article.id}`, "weekly", 0.7, toDate(article.updated_at)));
  }

  for (const course of backend?.courses ?? []) {
    const enSlug = normalizeSlug(course.slugs?.en);
    const arSlug = normalizeSlug(course.slugs?.ar || course.slugs?.en);
    if (!enSlug) continue;
    const en = `${BASE_URL}/en/courses/${enSlug}`;
    const ar = `${BASE_URL}/ar/courses/${arSlug}`;
    const languages = { en, ar, "x-default": en };
    const lastModified = toDate(course.updated_at) ?? SITE_UPDATED;
    entries.push({ url: en, lastModified, changeFrequency: "weekly", priority: 0.8, alternates: { languages } });
    entries.push({ url: ar, lastModified, changeFrequency: "weekly", priority: 0.8, alternates: { languages } });
  }

  for (const lecture of backend?.lectures ?? []) {
    const enCourse = normalizeSlug(lecture.slugs?.en?.course_slug);
    const enLecture = normalizeSlug(lecture.slugs?.en?.lecture_slug);
    const arCourse = normalizeSlug(lecture.slugs?.ar?.course_slug || lecture.slugs?.en?.course_slug);
    const arLecture = normalizeSlug(lecture.slugs?.ar?.lecture_slug || lecture.slugs?.en?.lecture_slug);
    if (!enCourse || !enLecture) continue;
    const en = `${BASE_URL}/en/courses/${enCourse}/${enLecture}`;
    const ar = `${BASE_URL}/ar/courses/${arCourse}/${arLecture}`;
    const languages = { en, ar, "x-default": en };
    const lastModified = toDate(lecture.updated_at) ?? SITE_UPDATED;
    entries.push({ url: en, lastModified, changeFrequency: "weekly", priority: 0.7, alternates: { languages } });
    entries.push({ url: ar, lastModified, changeFrequency: "weekly", priority: 0.7, alternates: { languages } });
  }

  return entries;
}