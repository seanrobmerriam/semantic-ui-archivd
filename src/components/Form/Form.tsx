import type { FormHTMLAttributes } from "react";
import { formVariants, type FormVariantOptions } from "./form.variants";
import "../../styles/semantic.css";
import "./form.css";
export interface FormProps
  extends FormHTMLAttributes<HTMLFormElement>, FormVariantOptions {}
export default function Form({
  state,
  size,
  inverted,
  className,
  children,
  ...attrs
}: FormProps) {
  return (
    <form
      {...attrs}
      className={formVariants({ state, size, inverted, className })}
      aria-busy={attrs["aria-busy"] ?? (state === "loading" ? true : undefined)}
    >
      {children}
    </form>
  );
}
