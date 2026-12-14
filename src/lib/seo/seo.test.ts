/**
 * SEO regression tests.
 *
 * Run with `npm test` (Node's built-in test runner — no test framework, no new
 * dependencies). These cover the invariants that previously broke silently and
 * shipped to production:
 *
 *  - canonical URLs containing a literal "/undefined/" segment, because a page
 *    read process.env.SITE_URL with no fallback;
 *  - the sitemap listing every static URL twice;
 *  - Person.name collapsing into Person.alternateName when SITE_NAME was set
 *    to the ASCII spelling.
 *
 * Everything here is a pure function call. No browser, no server, no snapshots.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import {
  baseUrl,
  createMetadata,
  localeUrl,
  normalisePath,
  resolveBaseUrl,
  siteName,
} from "./metadata";
import { personSchema } from "./person";
import { locales, defaultLocale } from "@/i18n/config";
import sitemap from "@/app/sitemap";
import { nordicSpainLocales } from "@/app/[locale]/nordic-spain/locales";

const ORIGIN = "https://asaeriksson.com";

/** Pull the canonical out of a Metadata object, asserting it is a string. */
const canonicalOf = (meta: ReturnType<typeof createMetadata>): string => {
  const value = meta.alternates?.canonical;
  assert.equal(typeof value, "string", "canonical should be a plain string");
  return value as string;
};

const languagesOf = (
  meta: ReturnType<typeof createMetadata>
): Record<string, string> =>
  (meta.alternates?.languages ?? {}) as Record<string, string>;

// ---------------------------------------------------------------------------
// 1. Canonical URL generation
// ---------------------------------------------------------------------------

test("canonical is absolute, on the production origin, and locale-prefixed", () => {
  const meta = createMetadata({
    locale: "en",
    path: "/about",
    title: "About",
    description: "d",
  });

  assert.equal(canonicalOf(meta), `${ORIGIN}/en/about`);
});

test("canonical never contains undefined, localhost or a doubled slash", () => {
  for (const locale of locales) {
    for (const path of ["", "/about", "/portfolio/matchkit", "/nordic-spain"]) {
      const canonical = canonicalOf(
        createMetadata({ locale, path, title: "t", description: "d" })
      );

      assert.doesNotMatch(canonical, /undefined/, `${locale}${path}`);
      assert.doesNotMatch(canonical, /localhost/, `${locale}${path}`);
      assert.doesNotMatch(canonical, /www\./, `${locale}${path}`);
      // Any "//" other than the one in "https://".
      assert.doesNotMatch(
        canonical.replace("https://", ""),
        /\/\//,
        `${locale}${path}`
      );
    }
  }
});

// ---------------------------------------------------------------------------
// 2. Locale-specific URLs
// ---------------------------------------------------------------------------

test("every supported locale gets its own canonical", () => {
  assert.deepEqual([...locales], ["en", "sv", "es"]);

  for (const locale of locales) {
    assert.equal(
      canonicalOf(
        createMetadata({ locale, path: "/services", title: "t", description: "d" })
      ),
      `${ORIGIN}/${locale}/services`
    );
  }
});

// ---------------------------------------------------------------------------
// 3. Hreflang generation
// ---------------------------------------------------------------------------

test("hreflang lists every locale plus x-default, and self-references", () => {
  for (const locale of locales) {
    const meta = createMetadata({
      locale,
      path: "/about",
      title: "t",
      description: "d",
    });
    const languages = languagesOf(meta);

    // One entry per locale, plus x-default.
    assert.deepEqual(
      Object.keys(languages).sort(),
      [...locales, "x-default"].sort()
    );

    // Reciprocal: each alternate points at that locale's own URL.
    for (const other of locales) {
      assert.equal(languages[other], `${ORIGIN}/${other}/about`);
    }

    // The page's own hreflang entry equals its canonical (self-reference).
    assert.equal(languages[locale], canonicalOf(meta));
  }
});

// ---------------------------------------------------------------------------
// 4. Nordic Spain locale restrictions
// ---------------------------------------------------------------------------

test("availableLocales restricts the advertised hreflang set", () => {
  const meta = createMetadata({
    locale: "en",
    path: "/nordic-spain",
    title: "t",
    description: "d",
    availableLocales: ["en"],
  });

  assert.deepEqual(Object.keys(languagesOf(meta)).sort(), ["en", "x-default"]);
});

test("a locale outside availableLocales canonicalises to one that exists", () => {
  // Guards the case where a page is reachable under a locale it has no copy
  // for: the canonical must not point at a URL that merely redirects.
  const meta = createMetadata({
    locale: "sv",
    path: "/nordic-spain",
    title: "t",
    description: "d",
    availableLocales: ["en"],
  });

  assert.equal(canonicalOf(meta), `${ORIGIN}/en/nordic-spain`);
});

test("Nordic Spain currently has copy for all three locales", () => {
  assert.deepEqual([...nordicSpainLocales].sort(), ["en", "es", "sv"]);
});

// ---------------------------------------------------------------------------
// 5. Homepage URL construction
// ---------------------------------------------------------------------------

test("homepage canonical has no trailing slash", () => {
  const meta = createMetadata({
    locale: "en",
    path: "",
    title: "Digital Product & AI Engineer",
    description: "d",
    isHome: true,
  });

  assert.equal(canonicalOf(meta), `${ORIGIN}/en`);
  assert.doesNotMatch(canonicalOf(meta), /\/$/);
});

test("the home title leads with the site name, other pages trail it", () => {
  const home = createMetadata({
    locale: "en",
    path: "",
    title: "Digital Product & AI Engineer",
    description: "d",
    isHome: true,
  });
  const inner = createMetadata({
    locale: "en",
    path: "/about",
    title: "About",
    description: "d",
  });

  assert.equal(
    (home.title as { absolute: string }).absolute,
    `${siteName} | Digital Product & AI Engineer`
  );
  assert.equal(
    (inner.title as { absolute: string }).absolute,
    `About | ${siteName}`
  );
});

test("titles do not repeat the site name", () => {
  const meta = createMetadata({
    locale: "en",
    path: "/about",
    title: "About",
    description: "d",
  });
  const title = (meta.title as { absolute: string }).absolute;
  const occurrences = title.split(siteName).length - 1;

  assert.equal(occurrences, 1, `site name appears ${occurrences}x in "${title}"`);
});

// ---------------------------------------------------------------------------
// 6. Missing / malformed environment variable handling
// ---------------------------------------------------------------------------

test("resolveBaseUrl falls back when SITE_URL is unset, blank or malformed", () => {
  const original = process.env.SITE_URL;

  try {
    for (const value of [undefined, "", "   ", "not a url ::::", "::::"]) {
      if (value === undefined) delete process.env.SITE_URL;
      else process.env.SITE_URL = value;

      assert.equal(
        resolveBaseUrl(),
        ORIGIN,
        `SITE_URL=${JSON.stringify(value)} should fall back`
      );
    }
  } finally {
    if (original === undefined) delete process.env.SITE_URL;
    else process.env.SITE_URL = original;
  }
});

test("resolveBaseUrl normalises a scheme-less host and strips trailing slashes", () => {
  const original = process.env.SITE_URL;

  try {
    for (const value of [
      "asaeriksson.com",
      "https://asaeriksson.com",
      "https://asaeriksson.com/",
      "https://asaeriksson.com///",
    ]) {
      process.env.SITE_URL = value;
      assert.equal(resolveBaseUrl(), ORIGIN, `SITE_URL=${value}`);
    }
  } finally {
    if (original === undefined) delete process.env.SITE_URL;
    else process.env.SITE_URL = original;
  }
});

test("baseUrl is an absolute origin with no trailing slash", () => {
  assert.match(baseUrl, /^https?:\/\/[^/]+$/);
});

// ---------------------------------------------------------------------------
// 7. Trailing slash normalisation
// ---------------------------------------------------------------------------

test("normalisePath collapses slashes and drops the trailing one", () => {
  const cases: Array<[string, string]> = [
    ["", ""],
    ["/", ""],
    ["//", ""],
    ["about", "/about"],
    ["/about", "/about"],
    ["/about/", "/about"],
    ["//about", "/about"],
    ["/about//", "/about"],
    ["/portfolio//matchkit/", "/portfolio/matchkit"],
  ];

  for (const [input, expected] of cases) {
    assert.equal(normalisePath(input), expected, `normalisePath(${JSON.stringify(input)})`);
  }
});

test("localeUrl produces the same URL however the path is written", () => {
  for (const variant of ["/about", "about", "/about/", "//about//"]) {
    assert.equal(localeUrl("en", variant), `${ORIGIN}/en/about`);
  }

  assert.equal(localeUrl("en"), `${ORIGIN}/en`);
  assert.equal(localeUrl("en", "/"), `${ORIGIN}/en`);
});

// ---------------------------------------------------------------------------
// 8. Sitemap: unique, canonical, indexable URLs only
// ---------------------------------------------------------------------------

test("sitemap contains no duplicate URLs", () => {
  const urls = sitemap().map((entry) => entry.url);
  const duplicates = urls.filter((url, i) => urls.indexOf(url) !== i);

  assert.deepEqual(duplicates, [], `duplicated: ${[...new Set(duplicates)].join(", ")}`);
  assert.equal(urls.length, new Set(urls).size);
});

test("sitemap excludes noindex placeholder routes", () => {
  for (const entry of sitemap()) {
    assert.doesNotMatch(entry.url, /\/blog(\/|$)/, `${entry.url} should not be listed`);
  }
});

test("every sitemap URL is absolute, canonical-shaped and clean", () => {
  const localePattern = locales.join("|");
  const shape = new RegExp(`^${ORIGIN}/(${localePattern})(/[^?#]*)?$`);

  for (const entry of sitemap()) {
    assert.match(entry.url, shape, `${entry.url} is not canonical-shaped`);
    assert.doesNotMatch(entry.url, /undefined|localhost|www\./, entry.url);
    assert.doesNotMatch(entry.url, /\/$/, `${entry.url} has a trailing slash`);
  }
});

test("sitemap URLs match the canonical the page itself would emit", () => {
  // The sitemap and createMetadata must not disagree about URL shape.
  const urls = new Set(sitemap().map((entry) => entry.url));

  for (const locale of locales) {
    for (const path of ["", "/about", "/services", "/portfolio", "/contact"]) {
      const canonical = canonicalOf(
        createMetadata({ locale, path, title: "t", description: "d" })
      );
      assert.ok(urls.has(canonical), `sitemap is missing ${canonical}`);
    }
  }
});

test("sitemap advertises x-default alongside the locale alternates", () => {
  for (const entry of sitemap()) {
    const languages = entry.alternates?.languages ?? {};
    assert.ok(
      "x-default" in languages,
      `${entry.url} has no x-default alternate`
    );
  }
});

test("x-default points at the default locale", () => {
  const meta = createMetadata({
    locale: "sv",
    path: "/about",
    title: "t",
    description: "d",
  });

  assert.equal(defaultLocale, "en");
  assert.equal(languagesOf(meta)["x-default"], `${ORIGIN}/en/about`);
});

// ---------------------------------------------------------------------------
// 9. Consistent Person identifiers
// ---------------------------------------------------------------------------

test("Person @id is anchored to the canonical origin", () => {
  assert.equal(personSchema["@id"], `${baseUrl}/#person`);
  assert.equal(personSchema["@type"], "Person");
});

test("Person name keeps the diacritic and differs from alternateName", () => {
  // Regression: `name` was wired to the configurable SITE_NAME, so setting
  // SITE_NAME to the ASCII spelling made name === alternateName and lost the
  // "Åsa" form from the structured data entirely.
  assert.equal(personSchema.name, "Åsa Eriksson");
  assert.equal(personSchema.alternateName, "Asa Eriksson");
  assert.notEqual(personSchema.name, personSchema.alternateName);
});

test("Person identity does not move with SITE_NAME", () => {
  const original = process.env.SITE_NAME;

  try {
    process.env.SITE_NAME = "Something Else";
    assert.equal(personSchema.name, "Åsa Eriksson");
  } finally {
    if (original === undefined) delete process.env.SITE_NAME;
    else process.env.SITE_NAME = original;
  }
});

test("structured data URLs contain no undefined or localhost", () => {
  const serialised = JSON.stringify(personSchema);

  assert.doesNotMatch(serialised, /undefined/);
  assert.doesNotMatch(serialised, /localhost/);
});

// ---------------------------------------------------------------------------
// 10. No route builds its own URLs
// ---------------------------------------------------------------------------

test("no route reads process.env.SITE_URL directly", () => {
  // The tests above prove the helpers are correct. They cannot prove a page
  // *uses* them — and that is precisely how the "/undefined/" canonicals
  // shipped: two routes read process.env.SITE_URL with no fallback and built
  // their own URLs. So walk the route tree and assert that only the seo module
  // touches the variable.
  //
  // Deliberately not checking for hardcoded "asaeriksson.com" strings: the
  // legal notice and privacy policy publish the domain as page content (it is
  // part of the LSSI-CE art. 10 identification), so that would be a false
  // positive on text that must not be rewritten to satisfy a test.
  const routes = path.join(process.cwd(), "src", "app");
  const offenders: string[] = [];

  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (!/\.(ts|tsx)$/.test(entry.name)) continue;

      if (/process\.env\.SITE_URL/.test(readFileSync(full, "utf8"))) {
        offenders.push(path.relative(process.cwd(), full));
      }
    }
  };

  walk(routes);

  assert.deepEqual(
    offenders,
    [],
    `these routes must build URLs via @/lib/seo/metadata instead:\n  ${offenders.join("\n  ")}`
  );
});
