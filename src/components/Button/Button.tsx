import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

import { isExternalUrl } from "@/lib/utils";

import {
  buttonVariants,
  type ButtonSize,
  type ButtonVariant,
} from "./button.variants";

import "../../styles/semantic.css";
import "./button.css";

interface CommonButtonProps {
  children?: ReactNode;

  variant?: ButtonVariant;
  size?: ButtonSize;

  loading?: boolean;
  fullWidth?: boolean;
  icon?: boolean;

  className?: string;
}

export type NativeButtonProps = CommonButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonButtonProps> & {
    href?: never;
  };

export type LinkButtonProps = CommonButtonProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof CommonButtonProps | "href"
  > & {
    href: string;
    disabled?: boolean;
  };

export type ButtonProps = NativeButtonProps | LinkButtonProps;

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const {
      href,

      variant = "primary",
      size = "md",

      loading = false,
      fullWidth = false,
      icon = false,

      disabled = false,

      target,
      rel,

      className,
      children,

      ...anchorProps
    } = props;

    const isDisabled = disabled || loading;
    const isExternal = isExternalUrl(href);

    const linkTarget = target ?? (isExternal ? "_blank" : undefined);

    const linkRel = rel ?? (isExternal ? "noopener noreferrer" : undefined);

    const classes = buttonVariants({
      variant,
      size,
      loading,
      disabled: isDisabled,
      fullWidth,
      icon,
      className,
    });

    return (
      <a
        {...anchorProps}
        className={classes}
        href={isDisabled ? undefined : href}
        target={isDisabled ? undefined : linkTarget}
        rel={isDisabled ? undefined : linkRel}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        tabIndex={isDisabled ? -1 : anchorProps.tabIndex}
        onClick={isDisabled ? undefined : anchorProps.onClick}
        onClickCapture={isDisabled ? undefined : anchorProps.onClickCapture}
        onKeyDown={isDisabled ? undefined : anchorProps.onKeyDown}
        onKeyUp={isDisabled ? undefined : anchorProps.onKeyUp}
      >
        {children}
      </a>
    );
  }

  const {
    variant = "primary",
    size = "md",

    loading = false,
    fullWidth = false,
    icon = false,

    disabled = false,

    type = "button",

    className,
    children,

    ...buttonProps
  } = props;

  const isDisabled = disabled || loading;

  const classes = buttonVariants({
    variant,
    size,
    loading,
    disabled: isDisabled,
    fullWidth,
    icon,
    className,
  });

  return (
    <button
      {...buttonProps}
      type={type}
      className={classes}
      disabled={isDisabled}
      aria-busy={loading || undefined}
    >
      {children}
    </button>
  );
}

export default Button;
