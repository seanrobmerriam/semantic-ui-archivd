import type { HTMLAttributes, ReactNode } from "react";
import {
  headerVariants,
  type HeaderVariantOptions,
  type HeaderLevel,
} from "./header.variants";
import "../../styles/semantic.css";
import "./header.css";

export interface HeaderProps
  extends
    Omit<HTMLAttributes<HTMLHeadingElement>, keyof HeaderVariantOptions>,
    HeaderVariantOptions {
  level?: HeaderLevel;
  subheader?: ReactNode;
}

export default function Header({
  size,
  dividing,
  block,
  inverted,
  color,
  level = 2,
  subheader,
  className,
  children,
  ...attrs
}: HeaderProps) {
  const Tag = `h${level}` as `h${HeaderLevel}`;
  const classes = headerVariants({
    size,
    dividing,
    block,
    inverted,
    color,
    className,
  });
  return (
    <Tag {...attrs} className={classes}>
      {children}
      {subheader != null && <span className="sub header">{subheader}</span>}
    </Tag>
  );
}
