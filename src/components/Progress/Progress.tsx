import type { HTMLAttributes, CSSProperties } from "react";
import {
  progressVariants,
  normalizeProgress,
  type ProgressVariantOptions,
} from "./progress.variants";
import "../../styles/semantic.css";
import "./progress.css";
export interface ProgressProps
  extends
    Omit<HTMLAttributes<HTMLDivElement>, "color">,
    ProgressVariantOptions {
  value?: number;
  max?: number;
  label: string;
}
export default function Progress({
  value,
  max = 100,
  label,
  color,
  size,
  indicating,
  className,
  style,
  ...attrs
}: ProgressProps) {
  const state = normalizeProgress(value, max);
  return (
    <div
      {...attrs}
      className={progressVariants({ color, size, indicating, className })}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={state.max}
      aria-valuenow={state.value}
      data-indeterminate={state.value === undefined || undefined}
      style={
        {
          ...style,
          "--asu-progress-percent": `${state.percent ?? 35}%`,
        } as CSSProperties
      }
    >
      <div className="bar">
        {state.percent !== undefined && (
          <div className="progress">{Math.round(state.percent)}%</div>
        )}
      </div>
      <div className="label">{label}</div>
    </div>
  );
}
