import Logo from "../Logo/Logo";
import NavbarMenu from "./Menu/NavbarMenu";
import { NavMenuProps } from "@/ui/types";
export interface NavbarProps {
  logoSrc: string;
  logoDarkModeSrc: string;
  /** Accessible name for the logo link — see LogoProps.logoLabel. */
  logoLabel?: string;
  logoLink?: string;
  navMenu: NavMenuProps;
}

/**
 * This component used to return null until a `useMounted` effect fired, so the
 * entire header — logo, navigation and toggle — was missing from the server
 * HTML and appeared a tick after hydration. The gate was also unnecessary:
 * every genuinely client-dependent child already guards itself (ThemeToggle
 * has its own mounted check, and the language dropdown is wrapped in
 * SafeDropdown), so the header now renders server-side.
 */
const Navbar = ({
  logoSrc,
  logoDarkModeSrc,
  logoLabel,
  logoLink,
  navMenu,
}: NavbarProps) => {
  return (
    <header className="absolute inset-0 flex items-center justify-between w-full h-16 z-50 px-4 sm:px-6 md:px-8 text-foreground bg-gradient-to-b from-background/50 to-transparent">
      {/*
        Raised above the menu background (z-index 60) so the real logo stays
        visible and clickable while the menu is open. The menu previously
        rendered its own copy of the logo inside the wiped layer to achieve
        this, which revealed a duplicate on open.
      */}
      <div className="relative z-[61]">
        <Logo
          logoSrc={logoSrc}
          logoDarkModeSrc={logoDarkModeSrc}
          logoLabel={logoLabel}
          logoLink={logoLink}
        />
      </div>
      <NavbarMenu {...navMenu} />
    </header>
  );
};

export default Navbar;
