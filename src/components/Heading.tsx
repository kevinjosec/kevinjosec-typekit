import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/cn";

export type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export type HeadingProps = ComponentPropsWithoutRef<"h1"> & {
  /** HTML heading level. Pick it for document structure, not for looks. Default `h1`. */
  as?: HeadingLevel;
  size?: "4xl" | "3xl" | "2xl" | "xl";
};

const sizeClasses = {
  "4xl": "text-5xl font-bold",
  "3xl": "text-4xl font-semibold",
  "2xl": "text-3xl font-semibold",
  xl: "text-2xl font-medium",
} as const;

export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(function Heading(
  { as: Tag = "h1", size = "2xl", className, ...props },
  ref,
) {
  return <Tag ref={ref} className={cn(sizeClasses[size], className)} {...props} />;
});
