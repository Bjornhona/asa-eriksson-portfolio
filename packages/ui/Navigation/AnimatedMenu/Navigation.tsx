"use client";
import { forwardRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { navVariants, navVariantsReduced } from "@/lib/animations";
import MenuItem from "@/ui/Navigation/AnimatedMenu/MenuItem";
import { NavLinkProps } from "@/ui/types";

interface NavigationProps {
  id: string;
  navLinks: NavLinkProps[];
  locale: string;
  isOpen: boolean;
  onLinkClick: () => void;
  buildHref: (href: string, locale: string) => string;
}

/**
 * The menu's link list.
 *
 * Deliberately has no `initial`/`animate` of its own: defining them opted this
 * subtree out of the parent nav's variant propagation, so the list and the
 * background were only ever in sync by coincidence. Inheriting the parent's
 * variant label keeps them locked together.
 *
 * `inert` while closed is what actually keeps the links out of the tab order.
 * Neither `opacity: 0` nor the old `clip-path: circle(0)` does that — the
 * links stayed focusable and were announced by screen readers.
 */
const Navigation = forwardRef<HTMLUListElement, NavigationProps>(
  ({ id, navLinks, locale, isOpen, onLinkClick, buildHref }, ref) => {
    const shouldReduceMotion = useReducedMotion();

    return (
      <motion.ul
        id={id}
        ref={ref}
        // Centred with inset-x-0 + mx-auto rather than left-1/2 with a
        // -translate-x-1/2: Framer writes `transform` inline, so a Tailwind
        // transform utility on an animated element is one `x`/`y` away from
        // silently breaking the centring.
        className="fixed inset-x-0 top-0 mx-auto w-[500px] max-w-[85vw] px-4 sm:px-6 md:px-8 pt-20 pb-6 z-[62]"
        variants={shouldReduceMotion ? navVariantsReduced : navVariants}
        inert={!isOpen}
      >
        {navLinks.map((link) => (
          <MenuItem
            key={link.href}
            link={link}
            href={buildHref(link.href, locale)}
            onLinkClick={onLinkClick}
          />
        ))}
      </motion.ul>
    );
  }
);

Navigation.displayName = "Navigation";

export default Navigation;
