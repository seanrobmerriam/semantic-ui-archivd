import { cn } from "@/lib/cn";
export interface BreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
  target?: string;
  rel?: string;
}
export function validateBreadcrumb(items: BreadcrumbItem[]) {
  if (items.filter((item) => item.current).length > 1)
    throw new Error("Breadcrumb accepts at most one current item.");
}
export interface BreadcrumbVariantOptions {
  className?: string;
}
export function breadcrumbVariants({
  className,
}: BreadcrumbVariantOptions = {}): string {
  return cn("ui", "breadcrumb", className);
}
