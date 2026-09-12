import type { InputHTMLAttributes, ReactNode } from "react";
import { inputVariants, type InputVariantOptions } from "./input.variants";
import "../../styles/semantic.css";
import "./input.css";
export interface InputProps
  extends
    Omit<InputHTMLAttributes<HTMLInputElement>, "size">,
    Omit<InputVariantOptions, "className"> {
  wrapperClass?: string;
  nativeSize?: number;
  leading?: ReactNode;
  trailing?: ReactNode;
}
export default function Input({
  size,
  fluid,
  loading,
  error,
  disabled,
  wrapperClass,
  nativeSize,
  leading,
  trailing,
  ...attrs
}: InputProps) {
  return (
    <div
      className={inputVariants({
        size,
        fluid,
        loading,
        error,
        disabled,
        className: wrapperClass,
      })}
    >
      {leading}
      <input
        {...attrs}
        size={nativeSize}
        disabled={disabled}
        aria-busy={attrs["aria-busy"] ?? (loading ? true : undefined)}
        aria-invalid={attrs["aria-invalid"] ?? (error ? true : undefined)}
      />
      {trailing}
    </div>
  );
}
