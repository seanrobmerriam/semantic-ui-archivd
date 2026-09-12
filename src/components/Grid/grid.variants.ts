import { cn } from "@/lib/cn";
export type GridColumns =
  1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16;
const columnClasses: Record<GridColumns, string> = {
  1: "one column",
  2: "two column",
  3: "three column",
  4: "four column",
  5: "five column",
  6: "six column",
  7: "seven column",
  8: "eight column",
  9: "nine column",
  10: "ten column",
  11: "eleven column",
  12: "twelve column",
  13: "thirteen column",
  14: "fourteen column",
  15: "fifteen column",
  16: "sixteen column",
};

export interface GridVariantOptions {
  columns?: GridColumns;
  stackable?: boolean;
  doubling?: boolean;
  divided?: boolean;
  relaxed?: boolean;
  centered?: boolean;
  className?: string;
}

export function gridVariants({
  columns,
  stackable,
  doubling,
  divided,
  relaxed,
  centered,
  className,
}: GridVariantOptions = {}): string {
  return cn(
    "ui grid",
    columns && columnClasses[columns],
    stackable && "stackable",
    doubling && "doubling",
    divided && "divided",
    relaxed && "relaxed",
    centered && "centered",
    className,
  );
}
