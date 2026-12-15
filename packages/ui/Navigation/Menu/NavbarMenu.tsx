"use client";
// import { useState } from "react";
import type { NavMenuProps } from "../../types";
import ThemeToggle from "./ThemeToggle";
// import Menu from "./Menu";
import LanguageSelector from "./LanguageSelector";
import SocialMediaLinks from "./SocialMediaLinks";
import SafeDropdown from "../../SafeDropdown/SafeDropdown";
// import BurgerMenu from "./BurgerMenu";
import Variants from "../AnimatedMenu/Variants";

/**
 * `children` is intentionally not part of this component any more. It used to
 * carry the navbar's logo and title straight into the menu's clip-path layer,
 * so opening the menu revealed a duplicate logo on top of the real one. The
 * real header stays visible via z-index instead.
 */
const NavbarMenu = ({
  modeSwitch,
  socialMediaLinks,
  navLinks,
  languages,
  locale = "",
  onLocaleChange,
  menuLabels,
}: NavMenuProps) => {
  // const [menuOpen, setMenuOpen] = useState(false);
  // const toggleMenu = () => setMenuOpen((prev) => !prev);
  const showLanguageSelector = languages.length > 1 && locale && onLocaleChange;

  return (
    <>
      {/* Above the menu background (z-index 60) so these controls stay visible
          and clickable while the menu is open. */}
      <div className="relative z-[61] flex items-center sm:gap-2 lg:gap-4 text-foreground mr-[-10px]">
        {modeSwitch && <ThemeToggle />}

        {socialMediaLinks.length > 0 && (
          <SocialMediaLinks socialMediaLinks={socialMediaLinks} />
        )}

        {showLanguageSelector && (
          <SafeDropdown>
            <LanguageSelector
              languages={languages}
              currentLocale={locale}
              onChange={onLocaleChange}
            />
          </SafeDropdown>
        )}

        {/* {navLinks.length > 0 && <BurgerMenu onToggleMenu={toggleMenu} />} */}
        {navLinks.length > 0 && (
          <Variants
            navLinks={navLinks}
            locale={locale}
            menuLabels={menuLabels}
          />
        )}
      </div>
      {/* <Menu menuOpen={menuOpen} toggleMenu={toggleMenu} navLinks={navLinks} locale={locale} /> */}
    </>
  );
};

export default NavbarMenu;
