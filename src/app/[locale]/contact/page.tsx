import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { type Locale } from "@/i18n/config";
import { createMetadata } from "@/lib/seo/metadata";
import ContactContent from "@/components/sections/Contact/ContactContent";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: "contact.meta" });

  return createMetadata({
    locale,
    path: "/contact",
    title: t("title"),
    description: t("description"),
    imageAlt: t("ogAlt"),
  });
}

const ContactPage = async ({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) => {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    // The <main> landmark now lives in the locale layout, so this is a plain
    // wrapper that keeps the page's own layout classes.
    <div className="relative min-h-screen">
      <ContactContent />
    </div>
  );
};

export default ContactPage;
