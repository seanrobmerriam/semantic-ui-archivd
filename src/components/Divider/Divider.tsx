import type { HTMLAttributes } from "react";
import {
  dividerVariants,
  type DividerVariantOptions,
} from "./divider.variants";
import "../../styles/semantic.css";
import "./divider.css";

export interface DividerProps
  extends
    Omit<HTMLAttributes<HTMLDivElement>, keyof DividerVariantOptions>,
    DividerVariantOptions {}

export default function Divider({
  horizontal,
  hidden,
  fitted,
  inverted,
  section,
  className,
  children,
  ...attrs
}: DividerProps) {
  const hasContent =
    children !== undefined && children !== null && children !== false;
  const classes = dividerVariants({
    horizontal: horizontal || hasContent,
    hidden,
    fitted,
    inverted,
    section,
    className,
  });
  return hasContent ? (
    <div
      {...attrs}
      className={classes}
      role="separator"
      aria-hidden={hidden || undefined}
    >
      {children}
    </div>
  ) : (
    <hr {...attrs} className={classes} aria-hidden={hidden || undefined} />
  );
}
