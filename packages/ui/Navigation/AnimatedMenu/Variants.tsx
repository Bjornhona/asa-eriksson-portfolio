"use client";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { sidebarVariants, sidebarVariantsReduced } from "@/lib/animations";
import Navigation from "@/ui/Navigation/AnimatedMenu/Navigation";
import MenuToggle from "@/ui/Navigation/AnimatedMenu/MenuToggle";
import styles from "./animatedMenu.module.css";
import { NavLinkProps } from "@/ui/types";

interface VariantsProps {
  navLinks: NavLinkProps[];
  locale?: string;
  /**
   * Localised accessible names for the toggle. Supplied by the app rather than
   * read here, so this package stays i18n-agnostic (same approach as
   * `logoLabel` on Logo).
   */
  menuLabels?: { open: string; close: string };
}

function buildHref(href: string, locale: string): string {
  if (!locale) return href;
  return href === "/" ? `/${locale}` : `/${locale}${href}`;
}

export default function Variants({
  navLinks,
  locale = "",
  menuLabels,
}: VariantsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // The menu id has to be stable between server and client for aria-controls.
  const menuId = `primary-menu-${useId()}`;

  const close = useCallback(() => setIsOpen(false), []);

  // Escape closes and hands focus back to the toggle, so a keyboard user is
  // not dropped at the top of the document (WCAG 2.1.2 / 2.4.3).
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setIsOpen(false);
      toggleRef.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // Lock body scroll while the overlay covers the page. The scrollbar width is
  // compensated so the layout does not shift sideways as it disappears.
  useEffect(() => {
    if (!isOpen) return;

    const { body, documentElement } = document;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const scrollbar = window.innerWidth - documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
    };
  }, [isOpen]);

  // Move focus to the first link once the menu is open.
  useEffect(() => {
    if (!isOpen) return;
    const first = listRef.current?.querySelector<HTMLAnchorElement>("a[href]");
    if (!first) return;

    const frame = requestAnimationFrame(() => first.focus());
    return () => cancelAnimationFrame(frame);
  }, [isOpen]);

  const background = shouldReduceMotion
    ? sidebarVariantsReduced
    : sidebarVariants;

  return (
    <div className="relative flex flex-none items-center w-[40px] h-[40px]">
      <motion.nav
        initial={false}
        animate={isOpen ? "open" : "closed"}
        className={`relative w-[40px] h-[40px] ${isOpen ? styles.open : styles.closed}`}
      >
        {/*
          Only the background is wiped. This used to be two clip-path layers:
          the second one wrapped the navbar's logo and title, so opening the
          menu revealed a duplicate logo on top of the real one. The real
          header (Navbar) now simply sits above this background via z-index.
        */}
        <motion.div className={styles.background} variants={background} />

        <Navigation
          id={menuId}
          ref={listRef}
          navLinks={navLinks}
          locale={locale}
          isOpen={isOpen}
          onLinkClick={close}
          buildHref={buildHref}
        />

        <MenuToggle
          ref={toggleRef}
          isOpen={isOpen}
          controls={menuId}
          label={isOpen ? menuLabels?.close : menuLabels?.open}
          toggle={() => setIsOpen((open) => !open)}
        />
      </motion.nav>
    </div>
  );
}
