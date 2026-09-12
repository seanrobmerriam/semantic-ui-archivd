import type { HTMLAttributes } from "react";
import { alertVariants, type AlertVariantOptions } from "./alert.variants";
import "../../styles/semantic.css";
import "./alert.css";

export interface AlertProps
  extends
    Omit<HTMLAttributes<HTMLDivElement>, keyof AlertVariantOptions>,
    AlertVariantOptions {
  title?: string;
}

export default function Alert({
  variant = "info",
  title,
  role,
  className,
  children,
  ...attrs
}: AlertProps) {
  const classes = alertVariants({ variant, className });
  return (
    <div
      {...attrs}
      className={classes}
      role={
        role ??
        (variant === "error" || variant === "warning" ? "alert" : "status")
      }
    >
      {title && <div className="header">{title}</div>}
      {children}
    </div>
  );
}
