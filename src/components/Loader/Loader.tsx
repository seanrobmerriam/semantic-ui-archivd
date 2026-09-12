import type { HTMLAttributes } from "react";
import { loaderVariants, type LoaderVariantOptions } from "./loader.variants";
import "../../styles/semantic.css";
import "./loader.css";

export interface LoaderProps
  extends
    Omit<HTMLAttributes<HTMLDivElement>, keyof LoaderVariantOptions>,
    LoaderVariantOptions {
  label?: string;
}

export default function Loader({
  size,
  active = true,
  inline = true,
  centered,
  inverted,
  label = "Loading",
  className,
  children,
  ...attrs
}: LoaderProps) {
  const classes = loaderVariants({
    size,
    active,
    inline,
    centered,
    inverted,
    className,
  });
  return (
    <div
      {...attrs}
      className={classes}
      role={active ? "status" : undefined}
      hidden={!active}
    >
      {label}
    </div>
  );
}
