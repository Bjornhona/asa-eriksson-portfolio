import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import { createMetadata } from "@/lib/seo/metadata";
import {
  legalBody,
  legalHeading,
  legalTitle,
} from "@/components/sections/Legal/legalTypography";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: "cookiesPolicy" });

  return createMetadata({
    locale,
    path: "/cookies-policy",
    title: t("title"),
    description: t("description"),
  });
}

const CookiesPolicyPage = () => {
  const t = useTranslations("cookiesPolicy");

  return (
    <div className="min-h-screen pb-12">
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24">
        <header className="mb-12 space-y-6">
          <h1 className={legalTitle}>
            {t("title")}
          </h1>
          <p>
            {t("lastUpdated")}
          </p>
          <p className={legalBody}>
            {t("description")}
          </p>
        </header>

        <section className="space-y-6">
          <h2 className={legalHeading}>
            1. {t("whatAreCookies")}
          </h2>
          <p className={legalBody}>
            {t("whatAreCookiesDescription")}
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h2 className={legalHeading}>
            2. {t("howThisWebsiteUsesCookies")}
          </h2>
          <p className={legalBody}>
            {t("howThisWebsiteUsesCookiesDescription")}
          </p>

          <h3 className="text-lg font-semibold text-foreground sm:text-xl">
            {t("analyticsCookies")}
          </h3>
          <p className={legalBody}>
            {t("analyticsCookiesDescription")}
          </p>

          <ul className="list-inside list-disc space-y-2 pl-2 text-base leading-7 text-foreground/90">
            <li>{t("pagesVisited")}</li>
            <li>{t("timeSpent")}</li>
            <li>{t("deviceType")}</li>
            <li>{t("approximateGeographicLocation")}</li>
          </ul>

          <p className={legalBody}>
            {t("dataCollected")}
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h2 className={legalHeading}>
            3. {t("thirdPartyCookies")}
          </h2>
          <p className={legalBody}>
            {t("thirdPartyCookiesDescription")}
          </p>
          <p className={legalBody}>
            {t("thirdPartyCookiesLearnMore")}:{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-link underline underline-offset-4 transition-colors hover:text-link-hover"
            >
              https://policies.google.com/privacy
            </a>
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h2 className={legalHeading}>
            4. {t("managingCookies")}
          </h2>
          <p className={legalBody}>
            {t("managingCookiesDescription")}
          </p>
          <p className={legalBody}>
            {t("disablingCookiesMayAffect")}
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h2 className={legalHeading}>
            5. {t("changesToThisCookiesPolicy")}
          </h2>
          <p className={legalBody}>
            {t("changesToThisCookiesPolicyDescription")}
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h2 className={legalHeading}>
            6. {t("contact")}
          </h2>
          <p className={legalBody}>
            {t("contactDescription")}
          </p>
        </section>
      </article>
    </div>
  );
};

export default CookiesPolicyPage;
