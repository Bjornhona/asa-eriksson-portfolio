import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import { createMetadata } from "@/lib/seo/metadata";
import HomeContent from "@/components/sections/Home/HomeContent";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "home.meta",
  });

  return createMetadata({
    locale,
    path: "",
    title: t("title"),
    description: t("description"),
    image: "/portfolio-home.webp",
    imageAlt: t("ogAlt"),
    isHome: true,
  });
}

const HomePage = async ({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) => {
  const { locale } = await params;
  setRequestLocale(locale);

  return <HomeContent />;
};

export default HomePage;
