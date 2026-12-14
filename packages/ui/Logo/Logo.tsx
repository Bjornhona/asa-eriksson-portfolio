import Image from "next/image";
import Link from "next/link";

export interface LogoProps {
  logoSrc: string;
  logoLink?: string;
  logoDarkModeSrc?: string;
  /**
   * Accessible name for the link. Should say where it goes, not what it is —
   * e.g. "Åsa Eriksson – Home". This used to be a hardcoded "Logo", which
   * described the image and told a screen reader user nothing about the
   * destination (WCAG 2.4.4 Link Purpose).
   */
  logoLabel?: string;
  /** @deprecated Superseded by `logoLabel`; kept so existing callers compile. */
  logoAlt?: string;
}

/** `logoLink` defaults to the site root rather than "#", so a call site that
 *  forgets it still gets a working link instead of a dead anchor. Callers
 *  inside the localised tree should pass a locale-prefixed href. */
const Logo = ({
  logoSrc,
  logoLink = "/",
  logoDarkModeSrc,
  logoLabel,
  logoAlt,
}: LogoProps) => {
  const accessibleName = logoLabel ?? logoAlt ?? "Home";

  return (
    <Link href={logoLink} className="flex ml-[-10px]" aria-label={accessibleName}>
      {/*
        The link carries the accessible name, so the images are decorative:
        alt="" keeps them out of the accessibility tree and stops the name
        being announced twice.
      */}
      {/* Logo for dark mode */}
      {logoDarkModeSrc && (
        <Image
          className="hidden dark:block p-2"
          src={logoDarkModeSrc}
          alt=""
          aria-hidden="true"
          width={40}
          height={40}
          priority
        />
      )}
      {/* Logo for light mode */}
      <Image
        className="block dark:hidden p-2"
        src={logoSrc}
        alt=""
        aria-hidden="true"
        width={40}
        height={40}
        priority
      />
    </Link>
  );
};

export default Logo;
