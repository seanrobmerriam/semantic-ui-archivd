import { cn } from "@/lib/cn";
export type InputSize = "sm" | "md" | "lg";
export interface InputVariantOptions {
  size?: InputSize;
  fluid?: boolean;
  loading?: boolean;
  error?: boolean;
  disabled?: boolean;
  className?: string;
}
export function inputVariants({
  size = "md",
  fluid = false,
  loading = false,
  error = false,
  disabled = false,
  className,
}: InputVariantOptions = {}): string {
  return cn(
    "ui",
    "input",
    { sm: "small", md: "", lg: "large" }[size],
    fluid && "fluid",
    loading && "loading",
    error && "error",
    disabled && "disabled",
    className,
  );
}
