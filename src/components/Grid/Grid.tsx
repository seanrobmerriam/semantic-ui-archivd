import type { HTMLAttributes } from "react";
import { gridVariants, type GridVariantOptions } from "./grid.variants";
import "../../styles/semantic.css";
import "./grid.css";

export interface GridProps
  extends
    Omit<HTMLAttributes<HTMLDivElement>, keyof GridVariantOptions>,
    GridVariantOptions {}

export default function Grid({
  columns,
  stackable,
  doubling,
  divided,
  relaxed,
  centered,
  className,
  children,
  ...attrs
}: GridProps) {
  const classes = gridVariants({
    columns,
    stackable,
    doubling,
    divided,
    relaxed,
    centered,
    className,
  });
  return (
    <div {...attrs} className={classes}>
      {children}
    </div>
  );
}
