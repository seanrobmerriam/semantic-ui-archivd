import { cn } from "@/lib/cn";
export type MessageVariant =
  "default" | "info" | "success" | "warning" | "error";

export interface MessageVariantOptions {
  variant?: MessageVariant;
  compact?: boolean;
  floating?: boolean;
  attached?: boolean;
  className?: string;
}

export function messageVariants({
  variant = "default",
  compact,
  floating,
  attached,
  className,
}: MessageVariantOptions = {}): string {
  return cn(
    "ui message",
    variant !== "default" && variant,
    compact && "compact",
    floating && "floating",
    attached && "attached",
    className,
  );
}
