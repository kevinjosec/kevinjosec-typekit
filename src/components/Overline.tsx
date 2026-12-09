import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/cn";

export type OverlineProps = ComponentPropsWithoutRef<"span">;

export const Overline = forwardRef<HTMLSpanElement, OverlineProps>(function Overline(
  { className, ...props },
  ref,
) {
  return <span ref={ref} className={cn("text-xs font-medium uppercase tracking-widest text-gray-500", className)} {...props} />;
});
