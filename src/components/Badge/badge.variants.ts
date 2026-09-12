import {
  labelVariants,
  type LabelVariant,
  type LabelSize,
  type LabelColor,
} from "../Label/label.variants";
export type BadgeVariant = LabelVariant;
export type BadgeSize = LabelSize;
export type BadgeColor = LabelColor;

export interface BadgeVariantOptions {
  variant?: BadgeVariant;
  size?: BadgeSize;
  color?: BadgeColor;
  circular?: boolean;
  className?: string;
}

export function badgeVariants(options: BadgeVariantOptions = {}): string {
  return labelVariants(options);
}
