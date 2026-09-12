import { cn } from "@/lib/cn";
export type ProgressColor =
  | "red"
  | "orange"
  | "yellow"
  | "olive"
  | "green"
  | "teal"
  | "blue"
  | "violet"
  | "purple"
  | "pink"
  | "brown"
  | "grey"
  | "black";
export type ProgressSize = "sm" | "md" | "lg";
export interface ProgressVariantOptions {
  color?: ProgressColor;
  size?: ProgressSize;
  indicating?: boolean;
  className?: string;
}
export function progressVariants({
  color,
  size = "md",
  indicating = false,
  className,
}: ProgressVariantOptions = {}) {
  return cn(
    "ui",
    "progress",
    color,
    { sm: "small", md: "", lg: "large" }[size],
    indicating && "indicating",
    className,
  );
}
export function normalizeProgress(value?: number, max = 100) {
  const limit = Number.isFinite(max) && max > 0 ? max : 100;
  const normalized =
    value !== undefined && Number.isFinite(value)
      ? Math.max(0, Math.min(value, limit))
      : undefined;
  return {
    max: limit,
    value: normalized,
    percent: normalized === undefined ? undefined : (normalized / limit) * 100,
  };
}
