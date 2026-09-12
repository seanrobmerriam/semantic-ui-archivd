import { cn } from "@/lib/cn";
export interface RadioVariantOptions {
  disabled?: boolean;
  className?: string;
}
export function radioVariants({
  disabled = false,
  className,
}: RadioVariantOptions = {}): string {
  return cn("ui", "radio", "checkbox", disabled && "disabled", className);
}
