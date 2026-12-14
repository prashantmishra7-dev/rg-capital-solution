import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "on-dark" | "outline-on-dark";

interface ButtonLinkProps extends Omit<ComponentProps<typeof Link>, "className"> {
  variant?: ButtonVariant;
  size?: "md" | "lg";
  withArrow?: boolean;
  className?: string;
  children: ReactNode;
}

export function ButtonLink({ variant = "primary", size = "md", withArrow, className, children, ...rest }: ButtonLinkProps) {
  return (
    <Link className={["btn", `btn--${variant}`, `btn--${size}`, className].filter(Boolean).join(" ")} {...rest}>
      <span>{children}</span>
      {withArrow ? <ArrowRight className="btn__icon" size={18} aria-hidden="true" /> : null}
    </Link>
  );
}

interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant;
  size?: "md" | "lg";
}

export function Button({ variant = "primary", size = "md", className, type = "button", ...rest }: ButtonProps) {
  return <button type={type} className={["btn", `btn--${variant}`, `btn--${size}`, className].filter(Boolean).join(" ")} {...rest} />;
}

/** Inline text link with a trailing arrow, for "Read more" style actions with descriptive text. */
export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={["arrow-link", className].filter(Boolean).join(" ")}>
      <span>{children}</span>
      <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}
