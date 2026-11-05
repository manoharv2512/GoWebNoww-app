import type { CSSProperties } from "react";

/** Join class names, skipping falsy values. */
export const cx = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(" ");

/** Typed helper for inline CSS custom properties, e.g. vars({ "--d": ".12s" }). */
export const vars = (v: Record<string, string>) => v as CSSProperties;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;