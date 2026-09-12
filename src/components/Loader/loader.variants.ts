import { cn } from "@/lib/cn";
export type LoaderSize = "sm" | "md" | "lg";

export interface LoaderVariantOptions {
  size?: LoaderSize;
  active?: boolean;
  inline?: boolean;
  centered?: boolean;
  inverted?: boolean;
  className?: string;
}

export function loaderVariants({
  size,
  active = true,
  inline = true,
  centered,
  inverted,
  className,
}: LoaderVariantOptions = {}): string {
  return cn(
    "ui loader",
    size && { sm: "small", md: "", lg: "large" }[size],
    active && "active",
    inline && "inline",
    centered && "centered",
    inverted && "inverted",
    "text",
    className,
  );
}
