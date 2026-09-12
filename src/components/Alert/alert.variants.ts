import {
  messageVariants,
  type MessageVariant,
} from "../Message/message.variants";
export type AlertVariant = Exclude<MessageVariant, "default">;

export interface AlertVariantOptions {
  variant?: AlertVariant;
  className?: string;
}

export function alertVariants({
  variant = "info",
  className,
}: AlertVariantOptions = {}): string {
  return messageVariants({ variant, className });
}
