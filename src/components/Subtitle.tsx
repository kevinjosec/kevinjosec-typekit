import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/cn";
import type { HeadingLevel } from "./Heading";

export type SubtitleProps = ComponentPropsWithoutRef<"h3"> & {
  /** HTML heading level. Default `h3`. */
  as?: HeadingLevel;
};

export const Subtitle = forwardRef<HTMLHeadingElement, SubtitleProps>(function Subtitle(
  { as: Tag = "h3", className, ...props },
  ref,
) {
  return <Tag ref={ref} className={cn("text-lg font-medium text-gray-700", className)} {...props} />;
});
