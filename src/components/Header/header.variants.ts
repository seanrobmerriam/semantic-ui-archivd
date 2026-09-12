import { cn } from "@/lib/cn";
export type HeaderSize = "sm" | "md" | "lg";
export type HeaderLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeaderColor =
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

export interface HeaderVariantOptions {
  size?: HeaderSize;
  dividing?: boolean;
  block?: boolean;
  inverted?: boolean;
  color?: HeaderColor;
  className?: string;
}

export function headerVariants({
  size,
  dividing,
  block,
  inverted,
  color,
  className,
}: HeaderVariantOptions = {}): string {
  return cn(
    "ui header",
    size && { sm: "small", md: "", lg: "large" }[size],
    dividing && "dividing",
    block && "block",
    inverted && "inverted",
    color,
    className,
  );
}
