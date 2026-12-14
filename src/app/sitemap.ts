import type { MetadataRoute } from "next";
import { locales, defaultLocale } from "@/i18n/config";
import { baseUrl, localeUrl } from "@/lib/seo/metadata";
import { portfolioItems } from "./[locale]/portfolio/portfolioProjects";
import {
  defaultNordicSpainLocale,
  nordicSpainLocales,
} from "./[locale]/nordic-spain/locales";

/**
 * Indexable routes only. /blog and /blog/[slug] are deliberately absent: they
 * are placeholders carrying `noindex`, and a sitemap must not advertise a URL
 * that tells crawlers to go away.
 */
const staticPaths = [
  "",
  "/about",
  "/services",
  "/portfolio",
  "/contact",
  "/cookies-policy",
  "/privacy-policy",
  "/legal-notice",
];

// Same builder the page metadata uses, so a sitemap URL is always byte-identical
// to that page's canonical.
const getLocalizedUrl = localeUrl;

// Mirrors the hreflang set emitted by createMetadata, x-default included, so
// the sitemap and the pages never disagree about which versions exist.
const getAlternates = (path: string) => ({
  ...Object.fromEntries(
    locales.map((locale) => [locale, getLocalizedUrl(locale, path)]),
  ),
  "x-default": getLocalizedUrl(defaultLocale, path),
});

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  const profileImages = [
    `${baseUrl}/me-working2.webp`,
    `${baseUrl}/me-portrait-2026.webp`,
    `${baseUrl}/me-working-2026.webp`,
  ];

  for (const locale of locales) {
    for (const path of staticPaths) {
      // One entry per URL. This used to push twice — a bare second copy that
      // carried the /about images — which listed every static URL in the
      // sitemap twice.
      entries.push({
        url: getLocalizedUrl(locale, path),
        lastModified: new Date(),
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.8,
        ...(path === "/about" ? { images: profileImages } : {}),
        alternates: {
          languages: getAlternates(path),
        },
      });
    }

    for (const project of portfolioItems) {
      const path = `/portfolio/${project.slug}`;

      entries.push({
        url: getLocalizedUrl(locale, path),
        lastModified: new Date(project.date),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: getAlternates(path),
        },
      });
    }
  }

  // /nordic-spain is listed separately because it only exists in the locales
  // that have copy for it — listing it per-locale would advertise redirects.
  const nordicSpainPath = "/nordic-spain";
  const nordicSpainAlternates = {
    ...Object.fromEntries(
      nordicSpainLocales.map((locale) => [
        locale,
        getLocalizedUrl(locale, nordicSpainPath),
      ]),
    ),
    "x-default": getLocalizedUrl(
      defaultNordicSpainLocale,
      nordicSpainPath,
    ),
  };

  for (const locale of nordicSpainLocales) {
    entries.push({
      url: getLocalizedUrl(locale, nordicSpainPath),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: nordicSpainAlternates,
      },
    });
  }

  return entries;
}
