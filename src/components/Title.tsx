import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/cn";
import type { HeadingLevel } from "./Heading";

export type TitleProps = ComponentPropsWithoutRef<"h1"> & {
  /** HTML heading level. Default `h1`. */
  as?: HeadingLevel;
};

export const Title = forwardRef<HTMLHeadingElement, TitleProps>(function Title(
  { as: Tag = "h1", className, ...props },
  ref,
) {
  return <Tag ref={ref} className={cn("text-3xl font-bold", className)} {...props} />;
});
