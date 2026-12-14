import { Button as ButtonComponent, ButtonProps as ButtonComponentProps } from "@/ui/components/button";
import Link from "next/link";

export interface ButtonProps extends ButtonComponentProps {
  href?: string;
  children: React.ReactNode;
  target?: string;
}

/**
 * `href` has no default. It used to default to "#", which silently turned
 * every Button rendered without a destination into a focusable link that goes
 * nowhere (WCAG 2.4.4 / 4.1.2). With no href this now renders a real
 * <button> instead. Purely decorative chips should not use this component at
 * all — use a <span> with `buttonVariants(...)`.
 */
const Button = ({ href, children, ...props }: ButtonProps) => {
  return (
    <ButtonComponent
      {...props}
      asChild={!!href}
    >
      {href ? (
        <Link
        href={href}
        target={href.startsWith("http") || href.endsWith("pdf") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
          {children}
        </Link>
      ) : (
        children
      )}
    </ButtonComponent>
  );
};

export default Button;
