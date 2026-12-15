"use client";
import { motion, useReducedMotion } from "framer-motion";
import { itemVariants, itemVariantsReduced } from "@/lib/animations";
import Link from "next/link";
import { NavLinkProps } from "@/ui/types";

interface MenuItemProps {
  link: NavLinkProps;
  href: string;
  onLinkClick: () => void;
}

const MenuItem = ({ link, href, onLinkClick }: MenuItemProps) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.li
      className="relative p-2 cursor-pointer font-prompt text-lg"
      variants={shouldReduceMotion ? itemVariantsReduced : itemVariants}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
    >
      <Link
        href={href}
        onClick={onLinkClick}
        className="flex items-center justify-center gap-2 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focusRing"
      >
        {link.label}
      </Link>
    </motion.li>
  );
};

export default MenuItem;
