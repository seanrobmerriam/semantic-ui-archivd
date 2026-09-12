import { cn } from "@/lib/cn";
import {
  modalVariants,
  type ModalVariantOptions,
} from "../Modal/modal.variants";
export interface DialogVariantOptions extends ModalVariantOptions {}
export function dialogVariants({ className }: DialogVariantOptions = {}) {
  return modalVariants({ className: cn("asu-dialog", className) });
}
