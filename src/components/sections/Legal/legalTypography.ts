/**
 * Typography for the legal pages (legal notice, privacy policy, cookies
 * policy).
 *
 * These pages previously picked their elements by how large the global
 * stylesheet renders them rather than by meaning: the page title was an <h2>,
 * sections were <h3>, and every body paragraph was an <h6>. That produced a
 * document with no <h1>, a level skip from h3 to h6, and a dozen "headings"
 * that are really prose — WCAG 1.3.1 Info and Relationships.
 *
 * The markup is now h1 / h2 / p, and these class strings restore the exact
 * previous appearance, so the pages look identical while reading correctly to
 * assistive technology and to search engines.
 *
 * Values mirror globals.css:
 *   old h2 -> font-prompt, 2rem (3rem >=480px), weight 700, colour title
 *   old h3 -> font-prompt, 1.25rem (1.5rem >=640px), weight 600, colour title
 *   old h6 -> 0.875rem (1rem >=640px), weight 400, inherited family/colour
 *
 * `tracking-normal` on the title cancels the global `h1 { letter-spacing: 2px }`
 * that the real <h1> now inherits.
 */

/** Page title. Renders as the old <h2> did. */
export const legalTitle =
  "font-prompt text-3xl min-[480px]:text-4xl font-bold text-title tracking-normal";

/** Numbered section heading. Renders as the old <h3> did. */
export const legalHeading =
  "font-prompt text-xl sm:text-2xl font-semibold text-title";

/** Body paragraph. Renders as the old <h6> did. */
export const legalBody = "text-sm sm:text-base font-normal";
