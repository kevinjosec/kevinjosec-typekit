import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/cn";

export type CaptionProps = ComponentPropsWithoutRef<"span">;

export const Caption = forwardRef<HTMLSpanElement, CaptionProps>(function Caption(
  { className, ...props },
  ref,
) {
  return <span ref={ref} className={cn("text-xs text-gray-500", className)} {...props} />;
});
