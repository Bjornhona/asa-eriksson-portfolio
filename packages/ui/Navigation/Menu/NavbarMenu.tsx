"use client";
import type { NavMenuProps } from "../../types";
import ThemeToggle from "./ThemeToggle";
import LanguageSelector from "./LanguageSelector";
import SocialMediaLinks from "./SocialMediaLinks";
import SafeDropdown from "../../SafeDropdown/SafeDropdown";
import Variants from "../AnimatedMenu/Variants";

interface NavbarMenuProps extends NavMenuProps {
  isMenuOpen: boolean;
  onMenuOpenChange: (open: boolean) => void;
}

/**
 * `children` is intentionally not part of this component. It used to carry the
 * navbar's logo and title straight into the menu's clip-path layer, so opening
 * the menu revealed a duplicate logo on top of the real one. The real header
 * stays visible via z-index instead.
 */
const NavbarMenu = ({
  modeSwitch,
  socialMediaLinks,
  navLinks,
  languages,
  locale = "",
  onLocaleChange,
  menuLabels,
  isMenuOpen,
  onMenuOpenChange,
}: NavbarMenuProps) => {
  const showLanguageSelector = languages.length > 1 && locale && onLocaleChange;

  return (
    <div className="flex items-center sm:gap-2 lg:gap-4 text-foreground mr-[-10px]">
      {/*
        No z-index on this row, deliberately. It briefly had `z-[61]` so these
        controls would sit above the menu background, but that created a nested
        stacking context which took the blur layer (z-60) inside it with them.
        These controls belong *behind* the frosted overlay, like on main — so
        they are `inert` while the menu is open instead, which also keeps them
        out of the tab order.
      */}
      <div
        className="flex items-center sm:gap-2 lg:gap-4"
        inert={isMenuOpen}
      >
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
      </div>

      {navLinks.length > 0 && (
        <Variants
          navLinks={navLinks}
          locale={locale}
          menuLabels={menuLabels}
          isOpen={isMenuOpen}
          onOpenChange={onMenuOpenChange}
        />
      )}
    </div>
  );
};

export default NavbarMenu;
