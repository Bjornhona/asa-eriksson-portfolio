"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";
import styles from "./TitleHoverGlow.module.css";

export interface TitleHoverGlowProps {
  title: string;
}

/**
 * Per-character glow effect for headings.
 *
 * Accessibility: the visual effect needs one <span> per character, but a
 * screen reader walking that markup can announce the heading letter by letter.
 * So the character spans are `aria-hidden` and the full string is exposed once
 * via a visually-hidden copy. The heading therefore reads as one uninterrupted
 * phrase, and is not announced twice.
 *
 * The hover glow is driven by pointer events and `transition`, which users with
 * `prefers-reduced-motion: reduce` opt out of in the stylesheet; the colour
 * change (not motion) is retained, so the hover affordance still works.
 */
const TitleHoverGlow = ({ title = "Title" }: TitleHoverGlowProps) => {
  const glowNumber = title.length > 3 ? title.length - 3 : 1;
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(glowNumber);

  const titleChars = title.split("").map((char, index) => {
    const isHovered = hoveredIndex === index;
    const isAdjacent =
      hoveredIndex !== null &&
      (index === hoveredIndex - 1 || index === hoveredIndex + 1);

    const classNames = cn({
      [styles.hovered]: isHovered,
      [styles.hoverAdjacent]: isAdjacent,
    });
    return (
      <span
        key={index}
        data-char={char}
        className={classNames}
        onMouseOver={() => setHoveredIndex(index)}
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {char}
      </span>
    );
  });

  return (
    <>
      {/* The readable heading text, announced once. */}
      <span className="sr-only">{title}</span>
      {/* The decorative, per-character rendering. */}
      <span className={styles.title} aria-hidden="true">
        {titleChars}
      </span>
    </>
  );
};

export default TitleHoverGlow;
