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

  const t = await getTranslations({ locale, namespace: "privacyPolicy" });

  return createMetadata({
    locale,
    path: "/privacy-policy",
    title: t("title"),
    description: t("description"),
  });
}

const PrivacyPolicyPage = () => {
  const t = useTranslations("privacyPolicy");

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
            1. {t("websiteOwner")}
          </h2>

          <p className={legalBody}>
            {t("operatedBy")}
          </p>

          <p className={legalBody}><strong>Åsa Eriksson</strong></p>
          <p className={legalBody}>
            {t("developer")}
          </p>
          <p className={legalBody}>
            {t("website")}:{" "}
            <a
              href="https://asaeriksson.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-link underline underline-offset-4 transition-colors hover:text-link-hover"
            >
              https://asaeriksson.com
            </a>
          </p>

          <p className={legalBody}>
            {t("questions")}
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h2 className={legalHeading}>
            2. {t("informationCollected")}
          </h2>

          <p className={legalBody}>
            {t("collected")}
          </p>

          <h3 className={legalHeading}>
            2.1 {t("contactForm")}
          </h3>

          <p className={legalBody}>
            {t("contactFormDescription")}
          </p>

          <ul className="list-inside list-disc space-y-2 pl-2">
            <li>{t("name")}</li>
            <li>{t("email")}</li>
            <li>{t("message")}</li>
          </ul>

          <p className={legalBody}>
            {t.rich("used", {
              strong: (chunks) => <strong>{chunks}</strong>,
            })}
          </p>

          <p className={legalBody}>
            {t.rich("notUsed", {
              strong: (chunks) => <strong>{chunks}</strong>,
            })}
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h3 className={legalHeading}>
            2.2 {t("analyticsData")}
          </h3>

          <p className={legalBody}>
            {t.rich("analyticsDataDescription", {
              strong: (chunks) => <strong>{chunks}</strong>,
            })}
          </p>

          <p className={legalBody}>
            {t("analyticsDataCollected")}
          </p>

          <ul className="list-inside list-disc space-y-2 pl-2 text-base leading-7 text-foreground/90">
            <li>{t("pagesVisited")}</li>
            <li>{t("timeSpent")}</li>
            <li>{t("deviceType")}</li>
            <li>{t("browserType")}</li>
            <li>{t("approximateGeographicLocation")}</li>
            <li>{t("referringWebsites")}</li>
          </ul>

          <p className={legalBody}>
            {t("googleStore")}
          </p>

          <p className={legalBody}>
            {t("googlePrivacyPolicy")}:{" "}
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
          <h3 className={legalHeading}>
            2.3 {t("cookies")}
          </h3>

          <p className={legalBody}>
            {t.rich("cookiesDescription", {
              strong: (chunks) => <strong>{chunks}</strong>,
            })}
          </p>

          <p className={legalBody}>
            {t("cookiesStored")}
          </p>

          <p className={legalBody}>
            {t("cookiesDisabled")}
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h3 className={legalHeading}>
            2.4 {t("purposeOfDataProcessing")}
          </h3>

          <p className={legalBody}>
            {t("purposeOfDataProcessingDescription")}
          </p>

          <ul className="list-inside list-disc space-y-2 pl-2 text-base leading-7 text-foreground/90">
            <li>{t("respondingToContactInquiries")}</li>
            <li>{t("understandingWebsiteTraffic")}</li>
            <li>{t("improvingTheWebsite")}</li>
          </ul>

          <p className={legalBody}>
            {t("noPersonalData")}
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h3 className={legalHeading}>
            2.5 {t("dataRetention")}
          </h3>

          <p className={legalBody}>
            {t("messagesStored")}
          </p>
          <p className={legalBody}>
            {t("analyticsRetention")}
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h3 className={legalHeading}>
            2.6 {t("yourRights")}
          </h3>

          <p className={legalBody}>
            {t("europeanUnion")}
          </p>

          <ul className="list-inside list-disc space-y-2 pl-2 text-base leading-7 text-foreground/90">
            <li>{t("requestAccess")}</li>
            <li>{t("requestCorrection")}</li>
            <li>{t("requestDeletion")}</li>
            <li>{t("objectToProcessing")}</li>
          </ul>

          <p className={legalBody}>
            {t("ifYouWishToExerciseAnyOfTheseRights")}
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h3 className={legalHeading}>
            2.7 {t("thirdPartyServices")}
          </h3>

          <p className={legalBody}>
            {t("thirdPartyServicesDescription")}
          </p>

          <p className="font-semibold text-foreground">
            {t("googleAnalytics")}
          </p>
          <p className={legalBody}>
            {t("googleAnalyticsDescription")}
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h3 className={legalHeading}>
            2.8 {t("dataSecurity")}
          </h3>

          <p className={legalBody}>
            {t("dataSecurityDescription")}
          </p>
          <p className={legalBody}>
            {t("noMethodOfTransmission")}
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h3 className={legalHeading}>
            2.9 {t("changesToThisPolicy")}
          </h3>

          <p className={legalBody}>
            {t("changesToThisPolicyDescription")}
          </p>

          <p className={legalBody}>
            {t("anyUpdatesRevisionDate")}
          </p>
        </section>

        <hr className="my-12 border-gray-700" />

        <section className="space-y-6">
          <h3 className={legalHeading}>
            2.10 {t("contact")}
          </h3>

          <p className={legalBody}>
            {t("contactDescription")} <a href="mailto:info@asaeriksson.com">info@asaeriksson.com</a>.
          </p>
          <p className="font-semibold text-foreground">Åsa Eriksson</p>
        </section>
      </article>
    </div>
  );
};

export default PrivacyPolicyPage;
