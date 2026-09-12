import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import {
  paginationVariants,
  paginationItems,
  paginationBounds,
} from "./pagination.variants";
import "../../styles/semantic.css";
import "./pagination.css";
export interface PaginationProps extends HTMLAttributes<HTMLElement> {
  page: number;
  totalPages: number;
  hrefForPage: (page: number) => string;
  label?: string;
  siblingCount?: number;
}
export default function Pagination(props: PaginationProps) {
  const {
    page,
    totalPages,
    hrefForPage,
    label = "Pagination",
    siblingCount = 1,
    className,
    ...attrs
  } = props;
  const bounds = paginationBounds(page, totalPages);
  const items = paginationItems(page, totalPages, siblingCount);
  return (
    <nav
      aria-label={label}
      {...attrs}
      className={paginationVariants({ className })}
    >
      {bounds.total > 0 && (
        <>
          <a
            className={cn("item", bounds.page === 1 && "disabled")}
            href={bounds.page === 1 ? undefined : hrefForPage(bounds.page - 1)}
            aria-disabled={bounds.page === 1 || undefined}
            tabIndex={bounds.page === 1 ? -1 : undefined}
          >
            Previous
          </a>
          {items.map((item) =>
            typeof item === "number" ? (
              <a
                key={item}
                className={cn("item", item === bounds.page && "active")}
                href={hrefForPage(item)}
                aria-current={item === bounds.page ? "page" : undefined}
                aria-label={`Page ${item}`}
              >
                {item}
              </a>
            ) : (
              <span key={item} className="disabled item" aria-hidden="true">
                …
              </span>
            ),
          )}
          <a
            className={cn("item", bounds.page === bounds.total && "disabled")}
            href={
              bounds.page === bounds.total
                ? undefined
                : hrefForPage(bounds.page + 1)
            }
            aria-disabled={bounds.page === bounds.total || undefined}
            tabIndex={bounds.page === bounds.total ? -1 : undefined}
          >
            Next
          </a>
        </>
      )}
    </nav>
  );
}
