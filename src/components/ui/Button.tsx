import type { ReactNode } from "react";
import { SmartLink } from "./SmartLink";

type Variant = "filled" | "outline" | "ghost";

const base =
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-[transform,opacity] duration-200 ease-out-soft";

const variants: Record<Variant, string> = {
  filled: "bg-accent text-on-accent hover:-translate-y-0.5",
  outline: "border border-line text-ink hover:-translate-y-0.5 hover:border-ink/40",
  ghost: "text-ink hover:opacity-70",
};

export function buttonClass(variant: Variant = "outline", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

interface Props {
  href: string | undefined;
  variant?: Variant;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}

export function ButtonLink({ href, variant = "outline", className = "", children, ...rest }: Props) {
  return (
    <SmartLink href={href} className={buttonClass(variant, className)} {...rest}>
      {children}
    </SmartLink>
  );
}
