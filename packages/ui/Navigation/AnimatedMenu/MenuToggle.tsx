"use client";
import { forwardRef } from "react";
import styles from "./animatedMenu.module.css";
import Burger from "./burger";

interface MenuToggleProps {
  toggle: () => void;
  isOpen: boolean;
  /** id of the element this controls, for aria-controls. */
  controls: string;
  /**
   * Localised accessible name. Falls back to English only so the component
   * still has a name if the app forgets to pass one.
   */
  label?: string;
}

/**
 * Forwards its ref so Escape can return focus here after closing the menu.
 */
const MenuToggle = forwardRef<HTMLButtonElement, MenuToggleProps>(
  ({ toggle, isOpen, controls, label }, ref) => (
    <button
      ref={ref}
      type="button"
      className={styles.toggleContainer}
      onClick={toggle}
      aria-expanded={isOpen}
      aria-controls={controls}
      aria-label={label ?? (isOpen ? "Close menu" : "Open menu")}
    >
      <Burger />
    </button>
  )
);

MenuToggle.displayName = "MenuToggle";

export default MenuToggle;
