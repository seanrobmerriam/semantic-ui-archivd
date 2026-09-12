import type { HTMLAttributes } from "react";
import { badgeVariants, type BadgeVariantOptions } from "./badge.variants";
import "../../styles/semantic.css";
import "./badge.css";

export interface BadgeProps
  extends
    Omit<HTMLAttributes<HTMLSpanElement>, keyof BadgeVariantOptions>,
    BadgeVariantOptions {}

export default function Badge({
  variant,
  size,
  color,
  circular,
  className,
  children,
  ...attrs
}: BadgeProps) {
  const classes = badgeVariants({ variant, size, color, circular, className });
  return (
    <span {...attrs} className={classes}>
      {children}
    </span>
  );
}
