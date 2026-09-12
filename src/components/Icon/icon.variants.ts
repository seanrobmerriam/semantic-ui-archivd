import { cn } from "@/lib/cn";
export type IconSize = "sm" | "md" | "lg";

export interface IconVariantOptions {
  name?: string;
  size?: IconSize;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
}

export function iconVariants({
  name,
  size,
  loading,
  disabled,
  className,
}: IconVariantOptions = {}): string {
  return cn(
    "icon",
    name,
    size && { sm: "small", md: "", lg: "large" }[size],
    loading && "loading",
    disabled && "disabled",
    className,
  );
}
