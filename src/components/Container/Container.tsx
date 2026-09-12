import type { HTMLAttributes } from "react";
import {
  containerVariants,
  type ContainerVariantOptions,
} from "./container.variants";
import "../../styles/semantic.css";
import "./container.css";

export interface ContainerProps
  extends
    Omit<HTMLAttributes<HTMLDivElement>, keyof ContainerVariantOptions>,
    ContainerVariantOptions {}

export default function Container({
  fluid,
  text,
  textAlign,
  className,
  children,
  ...attrs
}: ContainerProps) {
  const classes = containerVariants({ fluid, text, textAlign, className });
  return (
    <div {...attrs} className={classes}>
      {children}
    </div>
  );
}
