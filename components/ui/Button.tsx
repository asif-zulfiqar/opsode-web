import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "dark" | "ghost";
type Tone = "light" | "dark";
type Size = "md" | "nav";

type BaseProps = {
  variant?: Variant;
  /** Background the button sits on. Only changes the ghost border. */
  tone?: Tone;
  /** md: 52px key. nav: 48px pill used in the navigation. */
  size?: Size;
  className?: string;
  children: ReactNode;
};

type LinkButtonProps = BaseProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof BaseProps> & { href: string };
type NativeButtonProps = BaseProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof BaseProps> & { href?: undefined };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const sizeClass: Record<Size, string> = {
  md: "",
  nav: "!h-12 !rounded-full !text-[15px]",
};

export function buttonClass({
  variant = "primary",
  tone = "light",
  size = "md",
  className,
}: Pick<BaseProps, "variant" | "tone" | "size" | "className">) {
  const variantClass =
    variant === "primary"
      ? "btn-primary"
      : variant === "dark"
        ? "btn-dark"
        : tone === "dark"
          ? "btn-ghost-dark"
          : "btn-ghost";
  return cn("btn", variantClass, sizeClass[size], className);
}

/**
 * Physical-key button. Renders a Next.js Link when `href` is given,
 * otherwise a native <button>.
 */
export function Button(props: ButtonProps) {
  const { variant, tone, size, className, children, ...rest } = props;
  const classes = buttonClass({ variant, tone, size, className });

  if (rest.href !== undefined) {
    const linkProps = rest as Omit<LinkButtonProps, keyof BaseProps>;
    return (
      <Link {...linkProps} className={classes}>
        {children}
      </Link>
    );
  }

  const buttonProps = rest as Omit<NativeButtonProps, keyof BaseProps>;
  return (
    <button type="button" {...buttonProps} className={classes}>
      {children}
    </button>
  );
}
