import { cn } from "@/lib/cn";
export type CheckboxVariant = "default" | "toggle" | "slider";
export interface CheckboxVariantOptions {
  variant?: CheckboxVariant;
  disabled?: boolean;
  className?: string;
}
export function checkboxVariants({
  variant = "default",
  disabled = false,
  className,
}: CheckboxVariantOptions = {}): string {
  return cn(
    "ui",
    variant !== "default" && variant,
    "checkbox",
    disabled && "disabled",
    className,
  );
}
