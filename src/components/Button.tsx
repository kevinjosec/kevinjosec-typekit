import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/cn";

export type ButtonTextProps = ComponentPropsWithoutRef<"span">;

/**
 * Text styled for use *inside* a button. Renders a `<span>`, not a `<button>`:
 * wrap it in your own `<button>` or link.
 */
export const ButtonText = forwardRef<HTMLSpanElement, ButtonTextProps>(function ButtonText(
  { className, ...props },
  ref,
) {
  return <span ref={ref} className={cn("text-base font-medium", className)} {...props} />;
});
