"use client";
import { useTranslations } from "next-intl";
import { useRouter, usePathname as useNextPathname } from "next/navigation";
import { getPathname } from "@/i18n/navigation";
import { locales, defaultLocale } from "@/i18n/config";
import { Navbar } from "@/ui";
import { navMenu } from "./navMenu";
import { NavLinkProps } from "@/ui/types";

/** Strip locale prefix from pathname to get internal path (e.g. /en/about → /about) */
function getPathnameWithoutLocale(fullPath: string): string {
  const segments = fullPath.split("/").filter(Boolean);
  if (
    segments.length > 0 &&
    (locales as readonly string[]).includes(segments[0])
  ) {
    const rest = segments.slice(1).join("/");
    return rest ? `/${rest}` : "/";
  }
  return fullPath || "/";
}

const AppNavbar = () => {
  const fullPathname = useNextPathname();
  const pathname = getPathnameWithoutLocale(fullPathname);
  const router = useRouter();
  const pathSegments = fullPathname.split("/").filter(Boolean);
  const localeFromPath =
    pathSegments[0] && (locales as readonly string[]).includes(pathSegments[0])
      ? pathSegments[0]
      : defaultLocale;
  const locale = localeFromPath;
  const t = useTranslations();

  const onLocaleChange = (newLocale: string) => {
    const newPath = getPathname({ href: pathname, locale: newLocale });
    router.replace(newPath);
  };

  const navLinks: NavLinkProps[] = navMenu.navLinks.map((link) => ({
    label: t(link.labelKey),
    href: link.href,
    icon: link.icon,
  }));

  return (
    <Navbar
      logoSrc="/logo-dark.svg"
      logoDarkModeSrc="/logo-light.svg"
      logoLabel={t("common.homeLink")}
      logoLink={locale ? `/${locale}` : "/"}
      siteName="Åsa Eriksson"
      // The home page already leads with the name in its hero, so there it
      // only appears while the menu is open.
      hideSiteNameUntilMenuOpen={pathname === "/"}
      navMenu={{
        ...navMenu,
        navLinks,
        locale,
        onLocaleChange,
        menuLabels: {
          open: t("common.menuOpen"),
          close: t("common.menuClose"),
        },
      }}
    />
  );
};

export default AppNavbar;
