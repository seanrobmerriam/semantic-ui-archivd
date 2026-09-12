import type { InputHTMLAttributes } from "react";
import { radioVariants, type RadioVariantOptions } from "./radio.variants";
import "../../styles/semantic.css";
import "./radio.css";
export interface RadioProps
  extends
    Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "children">,
    RadioVariantOptions {
  id: string;
  label: string;
  name: string;
  value: string;
  defaultChecked?: boolean;
  wrapperClass?: string;
}
export default function Radio({
  disabled,
  id,
  label,
  wrapperClass,
  checked,
  defaultChecked,
  ...attrs
}: RadioProps) {
  return (
    <div className={radioVariants({ disabled, className: wrapperClass })}>
      <input
        {...attrs}
        id={id}
        type="radio"
        disabled={disabled}
        checked={checked}
        defaultChecked={defaultChecked}
      />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}
