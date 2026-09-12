import { cn } from "@/lib/cn";
export type FormState = "default" | "loading" | "success" | "warning" | "error";
export type FormSize = "sm" | "md" | "lg";
export interface FormVariantOptions {
  state?: FormState;
  size?: FormSize;
  inverted?: boolean;
  className?: string;
}
export function formVariants({
  state = "default",
  size = "md",
  inverted = false,
  className,
}: FormVariantOptions = {}): string {
  return cn(
    "ui",
    "form",
    state !== "default" && state,
    { sm: "small", md: "", lg: "large" }[size],
    inverted && "inverted",
    className,
  );
}
