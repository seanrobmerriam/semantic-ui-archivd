import type { HTMLAttributes } from "react";
import { iconVariants, type IconVariantOptions } from "./icon.variants";
import "../../styles/semantic.css";
import "./icon.css";

export interface IconProps
  extends
    Omit<HTMLAttributes<HTMLElement>, keyof IconVariantOptions>,
    IconVariantOptions {
  name: string;
  decorative?: boolean;
  label?: string;
}

export default function Icon({
  name,
  size,
  loading,
  disabled,
  decorative = true,
  label,
  className,
  children,
  ...attrs
}: IconProps) {
  if (!decorative && !label?.trim())
    throw new Error("A meaningful Icon requires a nonempty label.");

  const classes = iconVariants({ name, size, loading, disabled, className });
  return (
    <i
      {...attrs}
      className={classes}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
    ></i>
  );
}
