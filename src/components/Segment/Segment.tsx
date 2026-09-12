import type { HTMLAttributes } from "react";
import {
  segmentVariants,
  type SegmentVariantOptions,
} from "./segment.variants";
import "../../styles/semantic.css";
import "./segment.css";

export interface SegmentProps
  extends
    Omit<HTMLAttributes<HTMLElement>, keyof SegmentVariantOptions>,
    SegmentVariantOptions {}

export default function Segment({
  variant = "default",
  basic,
  padded,
  compact,
  inverted,
  loading,
  color,
  className,
  children,
  ...attrs
}: SegmentProps) {
  const classes = segmentVariants({
    variant,
    basic,
    padded,
    compact,
    inverted,
    loading,
    color,
    className,
  });
  return (
    <section {...attrs} className={classes} aria-busy={loading || undefined}>
      {children}
    </section>
  );
}
