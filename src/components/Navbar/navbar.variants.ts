import { cn } from '@/lib/cn';

export type NavbarVariant =
  | 'default'
  | 'secondary'
  | 'pointing'
  | 'tabular'
  | 'text';

export type NavbarSize =
  | 'sm'
  | 'md'
  | 'lg';

export type NavbarPosition =
  | 'static'
  | 'top'
  | 'bottom';

export type NavbarColor =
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

export interface NavbarVariantOptions {
  variant?: NavbarVariant;
  size?: NavbarSize;
  position?: NavbarPosition;
  color?: NavbarColor;

  inverted?: boolean;
  borderless?: boolean;
  compact?: boolean;
  fluid?: boolean;
  stackable?: boolean;

  className?: string;
}

const variantClasses: Record<NavbarVariant, string> = {
  default: '',
  secondary: 'secondary',
  pointing: 'pointing',
  tabular: 'tabular',
  text: 'text',
};

const sizeClasses: Record<NavbarSize, string> = {
  sm: 'small',
  md: '',
  lg: 'large',
};

const positionClasses: Record<NavbarPosition, string> = {
  static: '',
  top: 'fixed top',
  bottom: 'fixed bottom',
};

export function navbarVariants({
  variant = 'default',
  size = 'md',
  position = 'static',
  color,

  inverted = false,
  borderless = false,
  compact = false,
  fluid = false,
  stackable = false,

  className,
}: NavbarVariantOptions = {}): string {
  return cn(
    'ui',
    'menu',
    'asu-navbar',

    variantClasses[variant],
    sizeClasses[size],
    positionClasses[position],

    color,

    inverted && 'inverted',
    borderless && 'borderless',
    compact && 'compact',
    fluid && 'fluid',
    stackable && 'stackable',

    className,
  );
}
