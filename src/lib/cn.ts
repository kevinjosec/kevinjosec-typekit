import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Joins class names and resolves Tailwind conflicts so that a consumer's
 * `className` reliably overrides the component's defaults
 * (e.g. `cn("text-base", "text-lg")` → `"text-lg"`).
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
