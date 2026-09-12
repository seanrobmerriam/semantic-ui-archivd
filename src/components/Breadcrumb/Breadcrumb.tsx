import { Fragment, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { isExternalUrl } from "@/lib/utils";
import {
  breadcrumbVariants,
  validateBreadcrumb,
  type BreadcrumbItem,
} from "./breadcrumb.variants";
import "../../styles/semantic.css";
import "./breadcrumb.css";
export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  label?: string;
  divider?: string;
}
export default function Breadcrumb({
  items,
  label = "Breadcrumb",
  divider = "/",
  className,
  ...attrs
}: BreadcrumbProps) {
  validateBreadcrumb(items);
  return (
    <nav
      aria-label={label}
      {...attrs}
      className={breadcrumbVariants({ className })}
    >
      {items.map((item, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <span className="divider" aria-hidden="true">
              {divider}
            </span>
          )}
          {item.href ? (
            <a
              className={cn("section", item.current && "active")}
              href={item.href}
              aria-current={item.current ? "page" : undefined}
              target={
                item.target ?? (isExternalUrl(item.href) ? "_blank" : undefined)
              }
              rel={
                item.rel ??
                (isExternalUrl(item.href) ? "noopener noreferrer" : undefined)
              }
            >
              {item.label}
            </a>
          ) : (
            <span
              className={cn("section", item.current && "active")}
              aria-current={item.current ? "page" : undefined}
            >
              {item.label}
            </span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
