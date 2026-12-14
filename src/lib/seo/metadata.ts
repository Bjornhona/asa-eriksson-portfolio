
import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/config";

const DEFAULT_BASE_URL = "https://asaeriksson.com";

/**
 * Absolute site origin used to build every canonical, hreflang and og:image URL.
 *
 * `SITE_URL` is optional: if it is unset, blank, or unparseable we fall back to
 * the production origin. Never return a bare/relative value — Next.js resolves
 * relative `alternates.canonical` against `metadataBase`, so a `undefined`
 * origin silently ships canonicals like `https://asaeriksson.com/undefined/en`.
 *
 * Exported so the regression tests can exercise the unset/blank/malformed
 * cases directly; `baseUrl` below is the value the app actually uses.
 */
export function resolveBaseUrl(): string {
  const raw = process.env.SITE_URL?.trim();
  if (!raw) return DEFAULT_BASE_URL;

  // Tolerate a host without a scheme ("asaeriksson.com"), which `new URL`
  // would otherwise reject and take the whole build down.
  const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;

  try {
    return new URL(candidate).origin;
  } catch {
    return DEFAULT_BASE_URL;
  }
}

export const baseUrl = resolveBaseUrl();

export const siteName = process.env.SITE_NAME?.trim() || "Åsa Eriksson";

const ogLocales: Record<Locale, string> = {
  en: "en_GB",
  sv: "sv_SE",
  es: "es_ES",
};

/**
 * Normalises a route path into the exact form used in canonical URLs:
 * leading slash, no trailing slash, no doubled slashes. The site has no
 * trailing-slash routes, so "/about/" and "/about" must not produce two
 * different canonicals.
 */
export function normalisePath(path: string): string {
  if (!path) return "";

  const withLeadingSlash = path.startsWith("/") ? path : `/${path}`;
  const collapsed = withLeadingSlash.replace(/\/{2,}/g, "/");
  const withoutTrailingSlash = collapsed.replace(/\/+$/, "");

  return withoutTrailingSlash;
}

/**
 * The single place a locale-prefixed absolute URL is built. Canonical,
 * hreflang, x-default, og:url and the sitemap all go through this, so they
 * cannot disagree about the shape of a URL.
 */
export function localeUrl(locale: string, path: string = ""): string {
  return `${baseUrl}/${locale}${normalisePath(path)}`;
}

type SEOProps = {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  type?: "website" | "article";
  /** Locales this page actually has copy for. Defaults to every site locale. */
  availableLocales?: readonly Locale[];
  isHome?: boolean;
  /** Keep a page out of the index (placeholder routes, thin content). */
  noIndex?: boolean;
};

export function createMetadata({
  locale,
  path = "",
  title,
  description,
  image = "/portfolio-home.webp",
  imageAlt = siteName,
  imageWidth,
  imageHeight,
  type = "website",
  availableLocales = locales,
  isHome = false,
  noIndex = false,
}: SEOProps): Metadata {
  // A page may be reached under a locale it has no copy for (and redirect from
  // there). Point the canonical at a locale that exists, so we never self-
  // canonicalise to a URL that only redirects.
  const canonicalLocale = availableLocales.includes(locale)
    ? locale
    : availableLocales[0];

  const canonical = localeUrl(canonicalLocale, path);

  const languages: Record<string, string> = Object.fromEntries(
    availableLocales.map((lang) => [lang, localeUrl(lang, path)])
  );

  // Tells search engines which version to serve for an unmatched language.
  languages["x-default"] = localeUrl(availableLocales[0], path);

  const fullTitle = isHome
    ? `${siteName} | ${title}`
    : `${title} | ${siteName}`;

  const ogImage = new URL(image, baseUrl).href;

  return {
    title: {
      absolute: fullTitle,
    },

    description,

    ...(noIndex ? { robots: { index: false, follow: true } } : {}),

    alternates: {
      canonical,
      languages,
    },

    openGraph: {
      type,
      siteName,
      title: fullTitle,
      description,
      url: canonical,
      locale: ogLocales[canonicalLocale],

      alternateLocale: availableLocales
        .filter((lang) => lang !== canonicalLocale)
        .map((lang) => ogLocales[lang]),

      images: [
        {
          url: ogImage,
          alt: imageAlt,
          width: imageWidth,
          height: imageHeight,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [
        {
          url: ogImage,
          alt: imageAlt,
        },
      ],
    },
  };
}
