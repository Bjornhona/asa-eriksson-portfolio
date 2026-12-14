import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales } from "@/i18n/config";
import CursorGlow from "@/components/CursorGlow/CursorGlow";
import AppNavbar from "@/components/Navigation/AppNavbar";
import AppFooter from "@/components/Navigation/AppFooter";
import SkipToContent from "@/components/Navigation/SkipToContent";
import MistBackground from "@/components/Backgrounds/MistBackground";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!(locales as readonly string[]).includes(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="relative min-h-screen scroll-smooth">
        <SkipToContent />
        <AppNavbar />
        <MistBackground />
        {/*
          The one <main> landmark for every page in this tree. Pages used to
          each decide whether to render their own, so most routes shipped with
          no main landmark at all and the skip link had nothing to target.
          tabIndex={-1} lets the skip link move focus here, not just scroll.
        */}
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <CursorGlow />
        <AppFooter />
      </div>
    </NextIntlClientProvider>
  );
}
