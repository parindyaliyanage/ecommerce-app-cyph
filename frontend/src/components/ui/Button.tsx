import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps } from "react";

type Variant = "primary" | "outline";

const variantClasses: Record<Variant, string> = {
  primary: "bg-black text-white hover:bg-black/80",
  outline: "border border-line bg-white text-black hover:bg-surface",
};

// The pill-shaped button of the design. Shared by <Button> and <ButtonLink>, so both look the same.
function buttonClasses(variant: Variant, className = "") {
  return `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]} ${className}`;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant };

export function Button({ variant = "primary", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, className)} {...props} />;
}

// Same look, but navigates to another page ("Shop Now", "View All")
type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant };

export function ButtonLink({ variant = "primary", className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClasses(variant, className)} {...props} />;
}
