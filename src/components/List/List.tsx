import type { OlHTMLAttributes } from "react";
import { listVariants, type ListVariantOptions } from "./list.variants";
import "../../styles/semantic.css";
import "./list.css";

export interface ListProps
  extends
    Omit<OlHTMLAttributes<HTMLOListElement>, keyof ListVariantOptions>,
    ListVariantOptions {}

export default function List({
  ordered,
  bulleted,
  divided,
  relaxed,
  horizontal,
  className,
  children,
  ...attrs
}: ListProps) {
  const Tag = ordered ? "ol" : "ul";

  const classes = listVariants({
    ordered,
    bulleted,
    divided,
    relaxed,
    horizontal,
    className,
  });
  return (
    <Tag {...attrs} className={classes}>
      {children}
    </Tag>
  );
}
