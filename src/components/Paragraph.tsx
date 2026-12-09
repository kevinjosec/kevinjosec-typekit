import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/cn";

export type ParagraphProps = ComponentPropsWithoutRef<"p"> & {
  size?: "sm" | "md" | "lg";
};

const sizeClasses = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
} as const;

export const Paragraph = forwardRef<HTMLParagraphElement, ParagraphProps>(function Paragraph(
  { size = "md", className, ...props },
  ref,
) {
  return <p ref={ref} className={cn(sizeClasses[size], className)} {...props} />;
});
