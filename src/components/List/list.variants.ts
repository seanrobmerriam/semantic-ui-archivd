import { cn } from "@/lib/cn";

export interface ListVariantOptions {
  ordered?: boolean;
  bulleted?: boolean;
  divided?: boolean;
  relaxed?: boolean;
  horizontal?: boolean;
  className?: string;
}

export function listVariants({
  ordered,
  bulleted,
  divided,
  relaxed,
  horizontal,
  className,
}: ListVariantOptions = {}): string {
  return cn(
    "ui list",
    ordered && "ordered",
    bulleted && "bulleted",
    divided && "divided",
    relaxed && "relaxed",
    horizontal && "horizontal",
    className,
  );
}
