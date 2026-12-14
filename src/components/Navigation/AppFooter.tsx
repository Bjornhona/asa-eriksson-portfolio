import { useLocale, useTranslations } from "next-intl";
import Logo from "../../../packages/ui/Logo/Logo";
import { Link } from "@/i18n/navigation";

const AppFooter = () => {
  const t = useTranslations();
  // `localePrefix: "always"`, so an unprefixed href would only redirect and
  // drop the visitor's language. The locale-aware Link prefixes for us; the
  // Logo takes a plain href, so it needs the prefix spelled out.
  const locale = useLocale();

  return (
    <footer className="absolute bottom-0 left-0 right-0 flex flex-col md:flex-row gap-4 justify-between z-40 py-4 px-4 sm:px-6 md:px-8 text-foreground bg-gradient-to-t from-background/50 to-transparent">
      <div className="flex items-end gap-1">
        <Logo
          logoSrc="/logo-dark.svg"
          logoDarkModeSrc="/logo-light.svg"
          logoLabel={t("common.homeLink")}
          logoLink={`/${locale}`}
        />
        <p className="pb-1">© 2026 Åsa Eriksson</p>
      </div>
      <p className="flex items-end gap-1 pb-1">
        <Link href="/privacy-policy">
          {t("footer.privacyPolicy")}
        </Link> | <Link href="/cookies-policy">
          {t("footer.cookiesPolicy")}
        </Link> | <Link href="/legal-notice">
          {t("footer.legalNotice")}
        </Link>
      </p>
    </footer>
  );
};

export default AppFooter;
