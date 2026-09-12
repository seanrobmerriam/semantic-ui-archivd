import type { AnchorHTMLAttributes, ReactNode } from "react";
import { labelVariants, type LabelVariantOptions } from "./label.variants";
import "../../styles/semantic.css";
import "./label.css";
import { isExternalUrl } from "@/lib/utils";

export interface LabelProps
  extends
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LabelVariantOptions>,
    LabelVariantOptions {
  href?: string;
  target?: string;
  rel?: string;
  detail?: ReactNode;
}

export default function Label({
  variant = "default",
  size,
  color,
  circular,
  pointing,
  href,
  target,
  rel,
  detail,
  className,
  children,
  ...attrs
}: LabelProps) {
  const Tag = href ? "a" : "span";
  const external = !!href && isExternalUrl(href);

  const classes = labelVariants({
    variant,
    size,
    color,
    circular,
    pointing,
    className,
  });
  return (
    <Tag
      {...attrs}
      className={classes}
      href={href}
      target={target ?? (external ? "_blank" : undefined)}
      rel={rel ?? (external ? "noopener noreferrer" : undefined)}
    >
      {children}
      {detail != null && <span className="detail">{detail}</span>}
    </Tag>
  );
}
