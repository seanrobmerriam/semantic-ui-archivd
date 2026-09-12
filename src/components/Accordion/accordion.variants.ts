import { cn } from "@/lib/cn";
export interface AccordionItem {
  id: string;
  title: string;
  content: string;
  disabled?: boolean;
}
export interface AccordionVariantOptions {
  className?: string;
}
export function accordionVariants({ className }: AccordionVariantOptions = {}) {
  return cn("ui", "accordion", "asu-accordion", className);
}
export function initialOpenIds(
  items: AccordionItem[],
  ids: string[] = [],
  multiple = false,
) {
  if (new Set(items.map((item) => item.id)).size !== items.length)
    throw new Error("Accordion item IDs must be unique.");
  const valid = items
    .filter((item) => !item.disabled && ids.includes(item.id))
    .map((item) => item.id);
  return multiple ? valid : valid.slice(0, 1);
}
