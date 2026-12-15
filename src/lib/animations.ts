import { Variants } from "framer-motion";

export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const container: Variants = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const cardContainer: Variants = {
  animate: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

export const cardItem: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/**
 * Menu easing — the same curve as fadeInUp/cardItem, so the menu feels like
 * the rest of the site. Open and close share one duration so the background
 * and the link list stay in step.
 */
const MENU_EASE = [0.22, 1, 0.36, 1] as const;

export const MENU_DURATION = 0.4;

export const navVariants: Variants = {
  open: {
    opacity: 1,
    transition: {
      duration: MENU_DURATION,
      ease: MENU_EASE,
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
  closed: {
    opacity: 0,
    // Leaves together with the background instead of ahead of it. The list
    // used to start closing immediately while the background sat out a 0.4s
    // delay, which left an empty panel on screen and then snapped shut.
    transition: {
      duration: MENU_DURATION * 0.6,
      ease: MENU_EASE,
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
};

export const itemVariants: Variants = {
  open: {
    y: 0,
    opacity: 1,
    // Was `stiffness: 1000` with no damping. Framer's default damping is 10,
    // giving a damping ratio of 0.158: every item overshot its target by ~61%
    // and oscillated for about 1.7s. 300/30 is ζ≈0.87 — still lively, no
    // bounce.
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
  closed: {
    y: 24,
    opacity: 0,
    transition: { duration: MENU_DURATION * 0.6, ease: MENU_EASE },
  },
  hover: {
    scale: 1.05,
  },
};

/**
 * Circular wipe for the menu background.
 *
 * A tween, not a spring. The previous `stiffness: 15` spring had a damping
 * ratio of 1.291 and took ~4.35s to settle — roughly 260 frames of clip-path
 * repaint over a full-viewport backdrop-filter layer, on every browser.
 * clip-path is expensive to animate, so frame count is the cost.
 *
 * `visibility` flips through `transitionEnd` on close, so the blurred layer
 * stops being composited once it is no longer visible without the blur
 * popping away at the start of the close.
 */
export const sidebarVariants: Variants = {
  open: {
    clipPath: "circle(2500px at calc(100vw - 25px) 32px)",
    visibility: "visible",
    transition: { duration: MENU_DURATION, ease: MENU_EASE },
  },
  closed: {
    clipPath: "circle(0px at calc(100vw - 25px) 32px)",
    transition: { duration: MENU_DURATION, ease: MENU_EASE },
    transitionEnd: { visibility: "hidden" },
  },
};

/**
 * prefers-reduced-motion counterparts: no wipe, no travel, no stagger — the
 * panel simply fades. The clip-path is held fully open in both states so the
 * reveal is not animated at all.
 */
export const navVariantsReduced: Variants = {
  open: { opacity: 1, transition: { duration: 0.15 } },
  closed: { opacity: 0, transition: { duration: 0.15 } },
};

export const itemVariantsReduced: Variants = {
  open: { y: 0, opacity: 1, transition: { duration: 0.15 } },
  closed: { y: 0, opacity: 0, transition: { duration: 0.15 } },
  hover: {},
};

export const sidebarVariantsReduced: Variants = {
  open: {
    clipPath: "circle(2500px at calc(100vw - 25px) 32px)",
    opacity: 1,
    visibility: "visible",
    transition: { duration: 0.15 },
  },
  closed: {
    clipPath: "circle(2500px at calc(100vw - 25px) 32px)",
    opacity: 0,
    transition: { duration: 0.15 },
    transitionEnd: { visibility: "hidden" },
  },
};
