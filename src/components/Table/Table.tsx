import type { TableHTMLAttributes, ReactNode } from "react";
import { tableVariants, type TableVariantOptions } from "./table.variants";
import "../../styles/semantic.css";
import "./table.css";
export interface TableProps
  extends
    Omit<TableHTMLAttributes<HTMLTableElement>, "color">,
    TableVariantOptions {
  caption?: ReactNode;
  head?: ReactNode;
  foot?: ReactNode;
}
export default function Table({
  celled,
  striped,
  compact,
  selectable,
  inverted,
  stackable,
  color,
  className,
  caption,
  head,
  foot,
  children,
  ...attrs
}: TableProps) {
  return (
    <table
      {...attrs}
      className={tableVariants({
        celled,
        striped,
        compact,
        selectable,
        inverted,
        stackable,
        color,
        className,
      })}
    >
      {caption != null && <caption>{caption}</caption>}
      {head != null && <thead>{head}</thead>}
      {children}
      {foot != null && <tfoot>{foot}</tfoot>}
    </table>
  );
}
