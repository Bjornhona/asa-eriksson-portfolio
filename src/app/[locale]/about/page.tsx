import { TimeLineWrapper } from "@/components/TimeLineWrapper/TimeLineWrapper";
import AboutHeroSection from "@/components/sections/About/Hero";
import AboutBackgroundSection from "@/components/sections/About/Background";
import AboutWhatIDoSection from "@/components/sections/About/WhatIDo";
import AboutApproachSection from "@/components/sections/About/Approach";
import AboutQuoteSection from "@/components/sections/About/Quote";
import AboutContactSection from "@/components/sections/About/Contact";
import AboutWorkedWithSection from "@/components/sections/About/WorkedWith";
import AboutExperienceSection from "@/components/sections/About/Experience";
import AboutCtaAndCVSection from "@/components/sections/About/CtaAndCV";
import AboutTechBeachMamaSection from "@/components/sections/About/TechBeachMama";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import JsonLd from "@/components/seo/JsonLd";
import { personSchema } from "@/lib/seo/person";
import { baseUrl, createMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "about.meta",
  });

  return createMetadata({
    locale,
    path: "/about",
    title: t("title"),
    description: t("description"),
    image: "/me-portrait-2026.webp",
    imageAlt: t("ogAlt"),
  });
}
export interface TimelineItemType {
  component: React.ReactNode;
  last?: boolean;
}

type AboutPageProps = {
  params: Promise<{ locale: Locale }>;
};

const AboutPage = async ({ params }: AboutPageProps) => {
  const { locale } = await params;

  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${baseUrl}/${locale}/about#profile`,
    url: `${baseUrl}/${locale}/about`,
    inLanguage: locale,
    mainEntity: personSchema,
  };
  
  const timelineItems: TimelineItemType[] = [
    {
      component: <AboutBackgroundSection />,
    },
    {
      component: <AboutWhatIDoSection />,
    },
    {
      component: <AboutApproachSection />,
    },
    {
      component: <AboutQuoteSection />,
    },
    {
      component: <AboutContactSection />,
    },
    {
      component: <AboutWorkedWithSection />,
    },
    {
      component: <AboutExperienceSection />,
    },
    {
      component: <AboutTechBeachMamaSection />,
      last: true,
    },
  ];

  return (
    <div className="relative container max-w-full pt-[64px] pb-16">
      <JsonLd data={profilePageSchema} />
      <AboutHeroSection />
      {timelineItems.map((item, index) => (
        <TimeLineWrapper
          index={index}
          key={index}
          last={item.last}
        >
          {item.component}
        </TimeLineWrapper>
      ))}
      <AboutCtaAndCVSection />
    </div>
  );
};

export default AboutPage;
