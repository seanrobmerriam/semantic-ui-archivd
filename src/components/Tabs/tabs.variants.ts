import { cn } from "@/lib/cn";
export type TabsVariant = "default" | "pointing" | "tabular";
export interface TabsItem {
  id: string;
  label: string;
  content: string;
  disabled?: boolean;
}
export interface TabsVariantOptions {
  variant?: TabsVariant;
  className?: string;
}
export function tabsVariants({ className }: TabsVariantOptions = {}) {
  return cn("asu-tabs", className);
}
export function tabsMenuVariants(variant: TabsVariant = "tabular") {
  return cn("ui", "menu", variant !== "default" && variant);
}
export function initialTab(items: TabsItem[], value?: string) {
  if (new Set(items.map((item) => item.id)).size !== items.length)
    throw new Error("Tabs item IDs must be unique.");
  return (
    items.find((item) => item.id === value && !item.disabled)?.id ??
    items.find((item) => !item.disabled)?.id
  );
}
export function nextTabIndex(key: string, index: number, length: number) {
  return key === "Home"
    ? 0
    : key === "End"
      ? length - 1
      : key === "ArrowRight"
        ? (index + 1) % length
        : key === "ArrowLeft"
          ? (index + length - 1) % length
          : undefined;
}
