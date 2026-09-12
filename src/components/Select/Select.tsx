import type { SelectHTMLAttributes } from "react";
import { selectVariants } from "./select.variants";
import "../../styles/semantic.css";
import "./select.css";
import type { SelectOption } from "./select.variants";
export interface SelectProps extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "children"
> {
  options: SelectOption[];
  placeholder?: string;
  wrapperClass?: string;
}
export default function Select({
  options,
  placeholder,
  wrapperClass,
  required,
  value,
  defaultValue,
  multiple,
  ...attrs
}: SelectProps) {
  return (
    <div className={selectVariants({ className: wrapperClass })}>
      <div className="field">
        <select
          {...attrs}
          required={required}
          multiple={multiple}
          value={value}
          defaultValue={
            defaultValue ??
            (value === undefined && placeholder !== undefined && !multiple
              ? ""
              : undefined)
          }
        >
          {placeholder !== undefined && (
            <option value="" disabled={required}>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
