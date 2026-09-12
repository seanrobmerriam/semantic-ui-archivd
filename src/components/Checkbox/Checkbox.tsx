import type { InputHTMLAttributes } from "react";
import {
  checkboxVariants,
  type CheckboxVariantOptions,
} from "./checkbox.variants";
import "../../styles/semantic.css";
import "./checkbox.css";
export interface CheckboxProps
  extends
    Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "children">,
    CheckboxVariantOptions {
  id: string;
  label: string;
  defaultChecked?: boolean;
  wrapperClass?: string;
}
export default function Checkbox({
  variant,
  disabled,
  id,
  label,
  wrapperClass,
  checked,
  defaultChecked,
  ...attrs
}: CheckboxProps) {
  return (
    <div
      className={checkboxVariants({
        variant,
        disabled,
        className: wrapperClass,
      })}
    >
      <input
        {...attrs}
        id={id}
        type="checkbox"
        disabled={disabled}
        checked={checked}
        defaultChecked={defaultChecked}
      />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}
