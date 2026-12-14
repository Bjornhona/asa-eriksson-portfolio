import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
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

  const t = await getTranslations({ locale, namespace: "legalNotice" });

  // This namespace has no dedicated meta description, so the page's own
  // "purpose of the website" clause stands in — already translated, and an
  // accurate summary of the page.
  return createMetadata({
    locale,
    path: "/legal-notice",
    title: t("title"),
    description: t("purposeOfTheWebsiteDescription"),
  });
}

const LegalNoticePage = () => {
  const t = useTranslations("legalNotice");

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
        </header>

        <section className="space-y-6">
          <h2 className={legalHeading}>
            1. {t("websiteOwner")}
          </h2>
          <p className={legalBody}>
            {t("operatedByDescription")}
          </p>
          <p className={legalBody}>
            <strong>{t("name")}:</strong> Åsa Eriksson
            <br />
            <strong>{t("website")}:</strong>{" "}
            https://www.asaeriksson.com
            <br />
            <strong>{t("activity")}:</strong>{" "}
            {t("frontendDevelopment")}
            <br />
            <strong>{t("contact")}:</strong>{" "}
            {t("contactDescription")}{" "}
            <a href="mailto:info@asaeriksson.com">
              info@asaeriksson.com
            </a>
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h2 className={legalHeading}>
            2. {t("purposeOfTheWebsite")}
          </h2>
          <p className={legalBody}>
            {t("purposeOfTheWebsiteDescription")}
          </p>
          <p className={legalBody}>
            {t("websiteMayAlsoProvideInformation")}
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h2 className={legalHeading}>
            3. {t("termsOfUse")}
          </h2>
          <p className={legalBody}>
            {t("termsOfUseDescription")}
          </p>
          <p className={legalBody}>
            {t("userAgreesNotToUseWebsite")}
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h2 className={legalHeading}>
            4. {t("intellectualProperty")}
          </h2>
          <p className={legalBody}>
            {t("intellectualPropertyDescription")}
          </p>
          <p className={legalBody}>
            {t("unauthorizedReproduction")}
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h2 className={legalHeading}>
            5. {t("externalLinks")}
          </h2>
          <p className={legalBody}>
            {t("externalLinksDescription")}
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h2 className={legalHeading}>
            6. {t("limitationOfLiability")}
          </h2>
          <p className={legalBody}>
            {t("limitationOfLiabilityDescription")}
          </p>
          <p className={legalBody}>
            {t("websiteOwnerShallNotBeHeldLiable")}
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h2 className={legalHeading}>
            7. {t("dataProtection")}
          </h2>
          <p className={legalBody}>
            {t("dataProtectionDescription")}
          </p>
          <p className={legalBody}>
            {t("moreInformation")}{" "}
            <Link href="/privacy-policy">
              {t("privacyPolicy")}
            </Link>
            .
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h2 className={legalHeading}>
            8. {t("applicableLaw")}
          </h2>
          <p className={legalBody}>
            {t("applicableLawDescription")}
          </p>
          <p className={legalBody}>
            {t("jurisdiction")}
          </p>
        </section>
      </article>
    </div>
  );
};

export default LegalNoticePage;
