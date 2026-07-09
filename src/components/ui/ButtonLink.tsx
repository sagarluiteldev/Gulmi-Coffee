import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ButtonLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href" | "className"> & {
  href: `#${string}` | string;
  children: ReactNode;
  variant?: "primary" | "dark" | "outline";
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  ...anchorProps
}: ButtonLinkProps) {
  return (
    <a className={`button button--${variant} ${className}`} href={href} {...anchorProps}>
      {children}
    </a>
  );
}
