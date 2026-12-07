import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = ComponentProps<"div"> & {
  hover?: boolean;
  /** Render as a dark-surface card for use on navy sections. */
  dark?: boolean;
  children: ReactNode;
};

export function Card({
  hover = false,
  dark = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        dark ? "card-dark" : "card",
        hover && "card-hover",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardBody({
  className,
  children,
  ...rest
}: ComponentProps<"div">) {
  return (
    <div className={cn("p-5 sm:p-6", className)} {...rest}>
      {children}
    </div>
  );
}
