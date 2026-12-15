"use client";
import { useCallback, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import Logo from "../Logo/Logo";
import NavbarMenu from "./Menu/NavbarMenu";
import { NavMenuProps } from "@/ui/types";

export interface NavbarProps {
  logoSrc: string;
  logoDarkModeSrc: string;
  /** Accessible name for the logo link — see LogoProps.logoLabel. */
  logoLabel?: string;
  logoLink?: string;
  /**
   * Wordmark shown beside the logo, inside the same link. Must also be
   * contained in `logoLabel` (WCAG 2.5.3 Label in Name).
   */
  siteName?: string;
  /**
   * On the home page the wordmark is redundant with the hero, so it is only
   * shown while the menu is open, fading in with it. Everywhere else it is
   * always visible.
   */
  hideSiteNameUntilMenuOpen?: boolean;
  navMenu: NavMenuProps;
}

/**
 * This component used to return null until a `useMounted` effect fired, so the
 * entire header — logo, navigation and toggle — was missing from the server
 * HTML and appeared a tick after hydration. The gate was also unnecessary:
 * every genuinely client-dependent child already guards itself (ThemeToggle
 * has its own mounted check, and the language dropdown is wrapped in
 * SafeDropdown), so the header now renders server-side.
 *
 * The open state lives here rather than inside the menu because the logo needs
 * to react to it too.
 */
const Navbar = ({
  logoSrc,
  logoDarkModeSrc,
  logoLabel,
  logoLink,
  siteName,
  hideSiteNameUntilMenuOpen = false,
  navMenu,
}: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const pathname = usePathname();

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  /**
   * Safety net: close on any route change, so no link can ever leave the menu
   * open behind the new page. The menu's own links already close it on click,
   * but anything added later — or a browser back/forward — gets this for free.
   *
   * Adjusted during render rather than in an effect. This is React's
   * documented pattern for resetting state when a value changes: it re-renders
   * immediately, before the browser paints, so the menu is never shown open on
   * the new route for a frame.
   *
   * It does not cover clicking the logo while already on the page it points
   * at — the pathname does not change, so this never triggers. That is why the
   * logo also closes the menu directly via onClick.
   */
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setIsMenuOpen(false);
  }

  const showSiteName = !hideSiteNameUntilMenuOpen || isMenuOpen;

  return (
    <header className="absolute inset-0 flex items-center justify-between w-full h-16 z-50 px-4 sm:px-6 md:px-8 text-foreground bg-gradient-to-b from-background/50 to-transparent">
      {/*
        Sits directly in the header's stacking context at z-61, one above the
        menu background (60), so the logo stays visible and clickable while the
        menu is open. The menu used to render its own copy of the logo inside
        the wiped layer to achieve this, which revealed a duplicate on open.
      */}
      <div className="relative z-[61] min-w-0">
        <Logo
          logoSrc={logoSrc}
          logoDarkModeSrc={logoDarkModeSrc}
          logoLabel={logoLabel}
          logoLink={logoLink}
          // Closes with the normal animation. Needed in its own right because
          // clicking the logo while already on the home page does not change
          // the pathname, so the route-change effect above never fires.
          onClick={closeMenu}
        >
          {siteName && (
            <motion.span
              // Matches the typography of the old <h5>: 16px, 18px from md,
              // weight 400, inherited foreground colour.
              className="font-prompt text-base md:text-lg font-normal leading-none truncate pt-2"
              initial={false}
              animate={{ opacity: showSiteName ? 1 : 0 }}
              transition={{ duration: shouldReduceMotion ? 0.15 : 0.35 }}
              // Hidden from assistive tech while invisible, so the link's name
              // never disagrees with what is on screen.
              aria-hidden={!showSiteName}
            >
              {siteName}
            </motion.span>
          )}
        </Logo>
      </div>

      <NavbarMenu
        {...navMenu}
        isMenuOpen={isMenuOpen}
        onMenuOpenChange={setIsMenuOpen}
      />
    </header>
  );
};

export default Navbar;
