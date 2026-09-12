import { cn } from "@/lib/cn";
export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}
export interface SelectVariantOptions {
  className?: string;
}
export function selectVariants({
  className,
}: SelectVariantOptions = {}): string {
  return cn("ui", "form", "asu-select", className);
}
