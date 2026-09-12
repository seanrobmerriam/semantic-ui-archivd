import type { HTMLAttributes } from "react";
import {
  statisticVariants,
  type StatisticVariantOptions,
} from "./statistic.variants";
import "../../styles/semantic.css";
import "./statistic.css";

export interface StatisticProps
  extends
    Omit<HTMLAttributes<HTMLDivElement>, keyof StatisticVariantOptions>,
    StatisticVariantOptions {
  value: string | number;
  label: string;
}

export default function Statistic({
  size,
  color,
  horizontal,
  inverted,
  value,
  label,
  className,
  children,
  ...attrs
}: StatisticProps) {
  const classes = statisticVariants({
    size,
    color,
    horizontal,
    inverted,
    className,
  });
  return (
    <div {...attrs} className={classes}>
      <div className="value">{value}</div>
      <div className="label">{label}</div>
    </div>
  );
}
