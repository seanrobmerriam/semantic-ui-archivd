import { cn } from "@/lib/cn";
export type LabelVariant = "default" | "basic";
export type LabelSize = "sm" | "md" | "lg";
export type LabelColor =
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

export interface LabelVariantOptions {
  variant?: LabelVariant;
  size?: LabelSize;
  color?: LabelColor;
  circular?: boolean;
  pointing?: boolean;
  className?: string;
}

export function labelVariants({
  variant = "default",
  size,
  color,
  circular,
  pointing,
  className,
}: LabelVariantOptions = {}): string {
  return cn(
    "ui label",
    variant === "basic" && "basic",
    size && { sm: "small", md: "", lg: "large" }[size],
    color,
    circular && "circular",
    pointing && "pointing",
    className,
  );
}
