import type {
  HTMLAttributes,
  ReactNode,
} from 'react';

import {
  navbarVariants,
  type NavbarColor,
  type NavbarPosition,
  type NavbarSize,
  type NavbarVariant,
} from './navbar.variants';

import '../../styles/semantic.css';
import './navbar.css';

export interface NavbarProps
  extends Omit<HTMLAttributes<HTMLElement>, 'color'> {
  children?: ReactNode;

  brand?: ReactNode;
  start?: ReactNode;
  end?: ReactNode;

  variant?: NavbarVariant;
  size?: NavbarSize;
  color?: NavbarColor;
  position?: NavbarPosition;

  inverted?: boolean;
  borderless?: boolean;
  compact?: boolean;
  fluid?: boolean;
  stackable?: boolean;
}

export function Navbar({
  children,

  brand,
  start,
  end,

  variant = 'default',
  size = 'md',
  color,
  position = 'static',

  inverted = false,
  borderless = false,
  compact = false,
  fluid = false,
  stackable = false,

  className,
  'aria-label': ariaLabel = 'Primary navigation',

  ...props
}: NavbarProps) {
  const classes = navbarVariants({
    variant,
    size,
    color,
    position,
    inverted,
    borderless,
    compact,
    fluid,
    stackable,
    className,
  });

  return (
    <nav
      {...props}
      className={classes}
      aria-label={ariaLabel}
    >
      {brand != null && (
        <div className="asu-navbar__brand item">
          {brand}
        </div>
      )}

      {start != null && (
        <div className="asu-navbar__start">
          {start}
        </div>
      )}

      {children}

      {end != null && (
        <div className="right menu">
          {end}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
