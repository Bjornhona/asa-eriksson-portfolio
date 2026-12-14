import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import { createMetadata } from "@/lib/seo/metadata";
import PageMotion from "@/components/sections/NordicSpain/PageMotion";
import NordicSpainHeroSection from "@/components/sections/NordicSpain/Hero";
import NordicSpainProblemSection from "@/components/sections/NordicSpain/Problem";
import NordicSpainServicesSection from "@/components/sections/NordicSpain/Services";
import NordicSpainLegalSideSection from "@/components/sections/NordicSpain/LegalSide";
import NordicSpainWhyMeSection from "@/components/sections/NordicSpain/WhyMe";
// import NordicSpainProofSection from "@/components/sections/NordicSpain/Proof";
import NordicSpainFaqSection from "@/components/sections/NordicSpain/Faq";
import NordicSpainClosingCtaSection from "@/components/sections/NordicSpain/ClosingCta";
import {
  defaultNordicSpainLocale,
  isNordicSpainLocale,
  nordicSpainLocales,
} from "./locales";

const path = "/nordic-spain";

export function generateStaticParams() {
  return nordicSpainLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const activeLocale = isNordicSpainLocale(locale)
    ? locale
    : defaultNordicSpainLocale;

  const t = await getTranslations({
    locale: activeLocale,
    namespace: "nordicSpain.meta",
  });

  // Only locales that actually have copy are advertised, so search engines are
  // not pointed at redirects. `authors`/`creator`/`publisher` are inherited
  // from the root layout.
  return createMetadata({
    locale: activeLocale,
    path,
    title: t("title"),
    description: t("description"),
    image: "/me-working-2026.webp",
    imageAlt: t("ogAlt"),
    imageWidth: 1200,
    imageHeight: 630,
    availableLocales: nordicSpainLocales,
  });
}

const NordicSpainPage = async ({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) => {
  const { locale } = await params;

  // Serving English copy under <html lang="sv"> would fail WCAG 3.1.1, so
  // locales without copy go to the one that has it. See ./locales.ts.
  if (!isNordicSpainLocale(locale)) {
    redirect(`/${defaultNordicSpainLocale}${path}`);
  }

  setRequestLocale(locale);

  return (
    <PageMotion>
      {/* The <main> landmark lives in the locale layout. */}
      <div className="relative container max-w-full pb-16 pt-[64px]">
        <NordicSpainHeroSection />
        <NordicSpainProblemSection />
        <NordicSpainServicesSection />
        <NordicSpainLegalSideSection />
        <NordicSpainWhyMeSection />
        {/* <NordicSpainProofSection /> */}
        <NordicSpainFaqSection />
        <NordicSpainClosingCtaSection />
      </div>
    </PageMotion>
  );
};

export default NordicSpainPage;
