import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/cn";

/** Accepts every native `<label>` prop, including `htmlFor`. */
export type LabelProps = ComponentPropsWithoutRef<"label"> & {
  size?: "sm" | "md";
};

const sizeClasses = {
  sm: "text-sm font-normal",
  md: "text-base font-medium",
} as const;

export const Label = forwardRef<HTMLLabelElement, LabelProps>(function Label(
  { size = "md", className, ...props },
  ref,
) {
  return <label ref={ref} className={cn(sizeClasses[size], className)} {...props} />;
});
