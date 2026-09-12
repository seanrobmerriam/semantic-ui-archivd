import { cn } from "@/lib/cn";
export interface ModalVariantOptions {
  className?: string;
}
export function modalVariants({ className }: ModalVariantOptions = {}) {
  return cn("ui", "modal", "asu-modal", className);
}
