import { cn } from "@/lib/cn";
export type StatisticSize = "sm" | "md" | "lg";
export type StatisticColor =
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

export interface StatisticVariantOptions {
  size?: StatisticSize;
  color?: StatisticColor;
  horizontal?: boolean;
  inverted?: boolean;
  className?: string;
}

export function statisticVariants({
  size,
  color,
  horizontal,
  inverted,
  className,
}: StatisticVariantOptions = {}): string {
  return cn(
    "ui statistic",
    size && { sm: "small", md: "", lg: "large" }[size],
    color,
    horizontal && "horizontal",
    inverted && "inverted",
    className,
  );
}
