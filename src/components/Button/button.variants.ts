import { cn } from '@/lib/cn';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'link'
  | 'destructive';

export type ButtonSize =
  | 'sm'
  | 'md'
  | 'lg';

export interface ButtonVariantOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: boolean;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'primary',
  secondary: 'secondary',
  outline: 'basic asu-button--outline',
  ghost: 'asu-button--ghost',
  link: 'asu-button--link',
  destructive: 'negative',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'small',
  md: '',
  lg: 'large',
};

export function buttonVariants({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  icon = false,
  className,
}: ButtonVariantOptions = {}): string {
  return cn(
    'ui',
    'button',

    variantClasses[variant],
    sizeClasses[size],

    loading && 'loading',
    disabled && 'disabled',
    fullWidth && 'fluid',
    icon && 'icon',

    className,
  );
}