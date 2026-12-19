import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconKey } from "./icons";

type Variant = "primary" | "secondary" | "ghost" | "light" | "whatsapp";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-200 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-navy-700 text-white shadow-[0_8px_20px_-10px_rgb(24_53_104/0.7)] hover:bg-navy-900",
  secondary: "border border-navy-700/25 bg-white text-navy-800 hover:border-navy-700 hover:bg-navy-50",
  ghost: "text-navy-700 hover:bg-navy-50",
  light: "bg-white text-navy-900 hover:bg-saffron-50",
  whatsapp: "border border-navy-700/25 bg-white text-navy-800 hover:border-navy-700 hover:bg-navy-50",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-[0.95rem]",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  size?: Size;
  icon?: IconKey;
  iconAfter?: IconKey;
  className?: string;
};

export function ButtonLink({ variant, size, icon, iconAfter, className = "", children, ...rest }: ButtonLinkProps) {
  return (
    <Link className={buttonClass(variant, size, className)} {...rest}>
      {icon && <Icon name={icon} className="size-[1.1rem]" />}
      {children}
      {iconAfter && <Icon name={iconAfter} className="size-[1.1rem]" />}
    </Link>
  );
}

/** Plain anchor for tel:, wa.me and other non-route links. */
export function ButtonAnchor({
  variant,
  size,
  icon,
  className = "",
  children,
  ...rest
}: ComponentProps<"a"> & { variant?: Variant; size?: Size; icon?: IconKey }) {
  return (
    <a className={buttonClass(variant, size, className)} {...rest}>
      {icon && <Icon name={icon} className="size-[1.1rem]" />}
      {children}
    </a>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  id,
  as: As = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  id?: string;
  as?: "h1" | "h2";
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className={`eyebrow ${center ? "justify-center" : ""}`}>{eyebrow}</p>}
      <As id={id} className="mt-4 font-serif text-3xl leading-[1.15] font-semibold tracking-tight sm:text-[2.6rem]">
        {title}
      </As>
      {intro && <div className="mt-5 text-lg leading-relaxed text-ink-muted">{intro}</div>}
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 font-semibold text-navy-700 underline-offset-4 hover:text-navy-900 hover:underline"
    >
      {children}
      <Icon name="arrow" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}
