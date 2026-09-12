import { cn } from "@/lib/cn";
export interface PaginationVariantOptions {
  className?: string;
}
export function paginationVariants({
  className,
}: PaginationVariantOptions = {}) {
  return cn("ui", "pagination", "menu", className);
}
export function paginationBounds(page: number, totalPages: number) {
  const total = Number.isFinite(totalPages)
    ? Math.min(Number.MAX_SAFE_INTEGER, Math.max(0, Math.floor(totalPages)))
    : 0;
  return {
    total,
    page: total
      ? Math.min(
          total,
          Math.max(1, Number.isFinite(page) ? Math.floor(page) : 1),
        )
      : 0,
  };
}
export function paginationItems(
  page: number,
  totalPages: number,
  siblingCount = 1,
): (number | "ellipsis-start" | "ellipsis-end")[] {
  const bounds = paginationBounds(page, totalPages);
  if (!bounds.total) return [];
  const siblings = Number.isFinite(siblingCount)
    ? Math.max(0, Math.min(100, Math.floor(siblingCount)))
    : 1;
  const start = Math.max(2, bounds.page - siblings),
    end = Math.min(bounds.total - 1, bounds.page + siblings);
  const result: (number | "ellipsis-start" | "ellipsis-end")[] = [1];
  if (start > 2) result.push(start === 3 ? 2 : "ellipsis-start");
  for (let i = start; i <= end; i++) result.push(i);
  if (end < bounds.total - 1)
    result.push(end === bounds.total - 2 ? bounds.total - 1 : "ellipsis-end");
  if (bounds.total > 1) result.push(bounds.total);
  return result;
}
