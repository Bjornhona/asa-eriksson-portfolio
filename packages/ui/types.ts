export type SocialMediaLinkType = "github" | "linkedin";
import { LucideIcon } from "lucide-react";
// export type SocialMediaLinkType = "github" | "linkedin" | "twitter" | "instagram" | "facebook" | "youtube" | "tiktok" | "pinterest" | "reddit" | "snapchat" | "spotify" | "soundcloud" | "twitch" | "website" | "email" | "phone" | "address" | "map" | "other";

export interface NavLinkProps {
  label: string;
  href: string;
  icon: LucideIcon;
}
export interface NavMenuProps {
  languages: string[];
  socialMediaLinks: { type: SocialMediaLinkType; href: string }[];
  modeSwitch: boolean;
  navLinks: NavLinkProps[];
  locale?: string;
  onLocaleChange?: (locale: string) => void;
  /**
   * Localised accessible names for the menu toggle. Supplied by the app so
   * this package needs no i18n dependency — the same approach as Logo's
   * `logoLabel`.
   */
  menuLabels?: { open: string; close: string };
}
