import { cn } from "@/lib/cn";
export type SegmentVariant = "default" | "raised" | "stacked" | "piled";
export type SegmentColor =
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

export interface SegmentVariantOptions {
  variant?: SegmentVariant;
  basic?: boolean;
  padded?: boolean;
  compact?: boolean;
  inverted?: boolean;
  loading?: boolean;
  color?: SegmentColor;
  className?: string;
}

export function segmentVariants({
  variant = "default",
  basic,
  padded,
  compact,
  inverted,
  loading,
  color,
  className,
}: SegmentVariantOptions = {}): string {
  return cn(
    "ui segment",
    variant !== "default" && variant,
    basic && "basic",
    padded && "padded",
    compact && "compact",
    inverted && "inverted",
    loading && "loading",
    color,
    className,
  );
}
