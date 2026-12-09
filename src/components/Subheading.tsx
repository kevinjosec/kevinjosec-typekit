import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/cn";
import type { HeadingLevel } from "./Heading";

export type SubheadingProps = ComponentPropsWithoutRef<"h2"> & {
  /** HTML heading level. Default `h2`. */
  as?: HeadingLevel;
  size?: "xl" | "lg" | "md";
};

const sizeClasses = {
  xl: "text-xl font-semibold",
  lg: "text-lg font-medium",
  md: "text-base font-medium",
} as const;

export const Subheading = forwardRef<HTMLHeadingElement, SubheadingProps>(function Subheading(
  { as: Tag = "h2", size = "lg", className, ...props },
  ref,
) {
  return <Tag ref={ref} className={cn(sizeClasses[size], className)} {...props} />;
});
