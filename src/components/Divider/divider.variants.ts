import { cn } from "@/lib/cn";

export interface DividerVariantOptions {
  horizontal?: boolean;
  hidden?: boolean;
  fitted?: boolean;
  inverted?: boolean;
  section?: boolean;
  className?: string;
}

export function dividerVariants({
  horizontal,
  hidden,
  fitted,
  inverted,
  section,
  className,
}: DividerVariantOptions = {}): string {
  return cn(
    "ui divider",
    horizontal && "horizontal",
    hidden && "hidden",
    fitted && "fitted",
    inverted && "inverted",
    section && "section",
    className,
  );
}
