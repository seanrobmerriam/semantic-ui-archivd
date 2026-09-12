import { cn } from "@/lib/cn";
export interface TextareaVariantOptions {
  error?: boolean;
  className?: string;
}
export function textareaVariants({
  error = false,
  className,
}: TextareaVariantOptions = {}): string {
  return cn("field", error && "error", className);
}
