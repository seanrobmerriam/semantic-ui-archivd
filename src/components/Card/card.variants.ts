import { cn } from '@/lib/cn';

export type CardVariant =
  | 'default'
  | 'raised'
  | 'outline'
  | 'flat';

export type CardColor =
  | 'red'
  | 'orange'
  | 'yellow'
  | 'olive'
  | 'green'
  | 'teal'
  | 'blue'
  | 'violet'
  | 'purple'
  | 'pink'
  | 'brown'
  | 'grey'
  | 'black';

export interface CardVariantOptions {
  variant?: CardVariant;
  color?: CardColor;

  fluid?: boolean;
  centered?: boolean;
  linked?: boolean;

  className?: string;
}

const variantClasses: Record<CardVariant, string> = {
  default: '',
  raised: 'raised',
  outline: 'asu-card--outline',
  flat: 'asu-card--flat',
};

export function cardVariants({
  variant = 'default',
  color,

  fluid = false,
  centered = false,
  linked = false,

  className,
}: CardVariantOptions = {}): string {
  return cn(
    'ui',
    'card',

    variantClasses[variant],

    color,

    fluid && 'fluid',
    centered && 'centered',
    linked && 'link',

    className,
  );
}