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
 * Menu easing.
 *
 * The link list uses the site's usual curve. The circular wipe uses a gentler
 * in-out curve, because the spring it replaced was overdamped (ζ=1.29) and so
 * started slowly and eased out — a strong ease-out curve reads as much snappier
 * than the original even at an identical duration.
 */
const MENU_EASE = [0.22, 1, 0.36, 1] as const;
const WIPE_EASE = [0.4, 0, 0.2, 1] as const;

/**
 * Perceived durations, measured from the springs this replaced.
 *
 * The old open spring (stiffness 15, Framer's default damping 10) ran for
 * ~4.35s to full settle, but almost all of that was an invisible tail: the
 * circle grows to a 2500px radius while the screen is covered far earlier.
 * The circle is centred top-right, so the wipe visibly finishes once its
 * radius reaches the bottom-left corner:
 *
 *     1440x900 desktop   needs r=1660px (66% of 2500)  -> covered at 0.73s
 *     1280x800 laptop    needs r=1471px (59%)          -> covered at 0.62s
 *      390x844 iPhone    needs r= 890px (36%)          -> covered at 0.37s
 *
 * 0.7s therefore reproduces what the old animation looked like on a desktop,
 * which is where it was slowest and most visible. (For reference, 95% of the
 * full 2500px radius was 1.77s — raise this if you want that instead.)
 *
 * The old close was a 0.4s delay followed by a fast spring (stiffness 400,
 * damping 40) that collapsed 95% of the way in 0.24s: ~0.64s end to end, but
 * with the first 0.4s spent sitting still. 0.6s of continuous motion matches
 * the overall length without the pause that left an empty panel on screen.
 *
 * Both are plain numbers — tune them freely, nothing else needs changing.
 */
export const MENU_OPEN_DURATION = 0.7;
export const MENU_CLOSE_DURATION = 0.6;

export const navVariants: Variants = {
  open: {
    opacity: 1,
    // Scaled to the wipe so links surface roughly as the circle sweeps past
    // them: the last of five starts at 0.2 + 4x0.07 = 0.48s, inside the 0.7s
    // sweep. These are the original values from main, which already suited a
    // sweep of this length.
    transition: {
      duration: MENU_OPEN_DURATION,
      ease: MENU_EASE,
      staggerChildren: 0.07,
      delayChildren: 0.2,
    },
  },
  closed: {
    opacity: 0,
    // Leaves with the background rather than ahead of it. The list used to
    // start closing immediately while the background sat out a 0.4s delay,
    // which left an empty panel on screen and then snapped shut. Finishing a
    // little before the wipe keeps the panel from looking empty as it closes.
    transition: {
      duration: MENU_CLOSE_DURATION * 0.7,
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
    transition: { duration: MENU_CLOSE_DURATION * 0.7, ease: MENU_EASE },
  },
  hover: {
    scale: 1.05,
  },
};

/**
 * The menu overlay is two layers, and the split is the whole point.
 *
 * `backdrop-filter` and an animated `clip-path` on the *same* element make the
 * browser re-sample and re-blur the full viewport against a different clip
 * region on every frame. That is what caused the flicker, on every browser.
 * It was confirmed by accident: an earlier commit broke the blur outright (a
 * `will-change` hint turned the layer into its own backdrop root) and the
 * flicker vanished while the clip-path animation was untouched; restoring the
 * blur brought it straight back.
 *
 * So the two effects are separated:
 *
 *   frost — full viewport, blurred, geometry never changes. Only `opacity`
 *           animates, which the compositor can handle from a single cached
 *           blurred snapshot because the backdrop behind it is static.
 *   wipe  — the tint colour alone, no filter of any kind, carrying the
 *           circular clip-path reveal.
 *
 * Composited together the resting state is identical to the single layer it
 * replaces: blur plus a 0.7-alpha tint.
 *
 * `visibility` flips through `transitionEnd` on close so neither layer is
 * composited at rest, without the blur popping away as the close begins.
 */
export const frostVariants: Variants = {
  open: {
    opacity: 1,
    visibility: "visible",
    transition: { duration: MENU_OPEN_DURATION, ease: WIPE_EASE },
  },
  closed: {
    opacity: 0,
    transition: { duration: MENU_CLOSE_DURATION, ease: WIPE_EASE },
    transitionEnd: { visibility: "hidden" },
  },
};

export const wipeVariants: Variants = {
  open: {
    clipPath: "circle(2500px at calc(100vw - 25px) 32px)",
    visibility: "visible",
    transition: { duration: MENU_OPEN_DURATION, ease: WIPE_EASE },
  },
  closed: {
    clipPath: "circle(0px at calc(100vw - 25px) 32px)",
    transition: { duration: MENU_CLOSE_DURATION, ease: WIPE_EASE },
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

/** Frost behaves the same under reduced motion, just faster. */
export const frostVariantsReduced: Variants = {
  open: { opacity: 1, visibility: "visible", transition: { duration: 0.15 } },
  closed: {
    opacity: 0,
    transition: { duration: 0.15 },
    transitionEnd: { visibility: "hidden" },
  },
};

/** The wipe holds its clip-path fully open and fades instead, so there is no
 *  sweeping motion at all. */
export const wipeVariantsReduced: Variants = {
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
