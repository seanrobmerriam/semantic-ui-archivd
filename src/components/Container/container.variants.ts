import { cn } from "@/lib/cn";

export interface ContainerVariantOptions {
  fluid?: boolean;
  text?: boolean;
  textAlign?: "left" | "center" | "right" | "justified";
  className?: string;
}

export function containerVariants({
  fluid,
  text,
  textAlign,
  className,
}: ContainerVariantOptions = {}): string {
  return cn(
    "ui container",
    fluid && "fluid",
    text && "text",
    textAlign &&
      (textAlign === "justified" ? "justified" : `${textAlign} aligned`),
    className,
  );
}
