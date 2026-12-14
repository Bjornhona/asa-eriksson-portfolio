import PortfolioHeroSection from "@/components/sections/Portfolio/Hero";
import { portfolioItems } from "./portfolioProjects";
import PortfolioContent from "@/components/sections/Portfolio/PortfolioContent";
import CtaSection from "@/components/sections/CtaSection";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import { createMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "portfolio.meta",
  });

  return createMetadata({
    locale,
    path: "/portfolio",
    title: t("title"),
    description: t("description"),
    imageAlt: t("ogAlt"),
  });
}

const PortfolioPage = () => {
  return (
    <div
      id="portfolio"
      className="relative container max-w-full pt-[64px] pb-16"
    >
      <PortfolioHeroSection />
      <PortfolioContent portfolioItems={portfolioItems} />
      <CtaSection
        title={"portfolio.cta.title"}
        description={"portfolio.cta.description"}
        buttonText={"portfolio.cta.buttonText"}
        buttonHref="/contact"
      />
    </div>
  );
};

export default PortfolioPage;
