import { useTranslations } from "next-intl";

/**
 * Skip link (WCAG 2.4.1 Bypass Blocks).
 *
 * Visually hidden until focused, then pinned to the top-left so the first Tab
 * press on any page offers a way past the navigation. It is a plain <a> with a
 * same-page fragment, so it works without JavaScript; the target
 * (`#main-content`, on the <main> in the locale layout) has tabIndex={-1} so
 * focus actually lands there rather than only scrolling.
 *
 * `sr-only` + `focus:not-sr-only` is the standard Tailwind pattern — the link
 * is never removed from the accessibility tree or the tab order, only from
 * view.
 */
const SkipToContent = () => {
  const t = useTranslations("common");

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-base focus:text-foreground focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-focusRing"
    >
      {t("skipToContent")}
    </a>
  );
};

export default SkipToContent;
