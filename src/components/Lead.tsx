import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/cn";

export type LeadTextProps = ComponentPropsWithoutRef<"p">;

export const LeadText = forwardRef<HTMLParagraphElement, LeadTextProps>(function LeadText(
  { className, ...props },
  ref,
) {
  return <p ref={ref} className={cn("text-lg font-normal", className)} {...props} />;
});
