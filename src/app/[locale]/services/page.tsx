import ServicesHeroSection from "@/components/sections/Services/Hero";
import ServicesSection from "@/components/sections/Services/Services";
import ProcessSection from "@/components/sections/Services/Process";
import ServicesQuoteSection from "@/components/sections/Services/Quote";
import ServicesCtaSection from "@/components/sections/Services/Cta";
// import ServicesWorkSection from "@/components/sections/Services/Work";
import ServicesPricingSection from "@/components/sections/Services/Pricing";
import TestimonialsSection from "@/components/sections/Testimonials/TestimonialsSection";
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
    namespace: "services.meta",
  });

  return createMetadata({
    locale,
    path: "/services",
    title: t("title"),
    description: t("description"),
    image: "/me-working-2026.webp",
    imageAlt: t("ogAlt"),
  });
}

const ServicesPage = () => {
  return (
    <div className="relative container max-w-full pt-[64px] pb-16">
      <ServicesHeroSection />
      <ServicesSection />
      <ProcessSection />
      <ServicesQuoteSection />
      {/* <ServicesWorkSection /> */}
      <TestimonialsSection />
      <ServicesPricingSection />
      <ServicesCtaSection />
    </div>
  );
};

export default ServicesPage;
