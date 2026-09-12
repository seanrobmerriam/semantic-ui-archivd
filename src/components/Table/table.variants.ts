import { cn } from "@/lib/cn";
export type TableColor =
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
export interface TableVariantOptions {
  celled?: boolean;
  striped?: boolean;
  compact?: boolean;
  selectable?: boolean;
  inverted?: boolean;
  stackable?: boolean;
  color?: TableColor;
  className?: string;
}
export function tableVariants({
  celled = false,
  striped = false,
  compact = false,
  selectable = false,
  inverted = false,
  stackable = false,
  color,
  className,
}: TableVariantOptions = {}): string {
  return cn(
    "ui",
    "table",
    celled && "celled",
    striped && "striped",
    compact && "compact",
    selectable && "selectable",
    inverted && "inverted",
    !stackable && "unstackable",
    color,
    className,
  );
}
