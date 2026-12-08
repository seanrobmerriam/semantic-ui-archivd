import { cx } from "../_unframework/cx";
import { listen } from "../_unframework/listen";
import {
  type ComponentPropsWithRef,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import "./Checkbox.uf.tsx.css";

export type CheckboxVariant = "checkbox" | "switch";

export interface CheckboxProps {
  /** Visible label, associated with the input through `for`/`id`. */
  label: string;
  /** Optional help text, associated through `aria-describedby`. */
  description?: string;
  /** Optional error text; sets `aria-invalid` and is announced with the description. */
  error?: string;
  /** `switch` keeps the native checkbox but exposes `role="switch"`. */
  variant?: CheckboxVariant;
  /** Overrides the generated id for the input. */
  inputId?: string;
  name?: string;
  value?: string;
  disabled?: boolean;
  required?: boolean;
}

export interface CheckboxEvents {
  onChange?: (checked: boolean) => void;
}

export interface CheckboxModels {
  checked?: boolean;
  onCheckedChange?: (value: boolean) => void;
}

export type CheckboxAttributes = Omit<
  ComponentPropsWithRef<"div">,
  | "label"
  | "description"
  | "error"
  | "variant"
  | "inputId"
  | "name"
  | "value"
  | "disabled"
  | "required"
  | "onChange"
  | "checked"
  | "onCheckedChange"
  | "children"
>;

export default function Checkbox({
  label,
  description,
  error,
  variant = "checkbox",
  inputId,
  name,
  value = "on",
  disabled = false,
  required = false,
  onChange: onChange_1,
  checked: checkedProp,
  onCheckedChange,
  className,
  style,
  ...attributes
}: CheckboxProps & CheckboxEvents & CheckboxModels & CheckboxAttributes) {
  const onChangeRef = useRef(onChange_1);
  useLayoutEffect(() => {
    onChangeRef.current = onChange_1;
  });

  const [localChecked, setLocalChecked] = useState<{ value: boolean }>({ value: false });
  const checked = checkedProp === undefined ? localChecked.value : checkedProp;

  const generatedId = `uf-id-${useId()}`;
  const id = useMemo(() => inputId ?? generatedId, [inputId, generatedId]);
  const descriptionId = useMemo(() => `${id}-description`, [id]);
  const errorId = useMemo(() => `${id}-error`, [id]);
  const describedBy = useMemo(() => {
    const ids = [description ? descriptionId : "", error ? errorId : ""];
    const joined = ids.filter((part) => part !== "").join(" ");
    return joined === "" ? undefined : joined;
  }, [description, descriptionId, error, errorId]);

  function onChange(event: Event) {
    onChangeRef.current?.((event.target as HTMLInputElement).checked);
  }

  const [inputListeners] = useState(
    () => (element: Element | null) => listen(element, "change", onChange),
  );

  return (
    <div
      className={cx("checkbox", className)}
      data-variant={variant}
      data-invalid={error ? "true" : undefined}
      style={style}
      data-uf-e24682f4=""
      {...attributes}
    >
      <input
        id={id}
        className="control"
        type="checkbox"
        role={variant === "switch" ? "switch" : undefined}
        name={name}
        value={value}
        checked={checked}
        onChange={(event) => {
          setLocalChecked({ value: event.target.checked });
          onCheckedChange?.(event.target.checked);
        }}
        disabled={disabled}
        required={required}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        ref={inputListeners}
        data-uf-e24682f4=""
      />
      <label className="label" htmlFor={id} data-uf-e24682f4="">
        {label}
      </label>
      {description ? (
        <p className="description" id={descriptionId} data-uf-e24682f4="">
          {description}
        </p>
      ) : null}
      {error ? (
        <p className="error" id={errorId} data-uf-e24682f4="">
          {error}
        </p>
      ) : null}
    </div>
  );
}
//# sourceMappingURL=Checkbox.tsx.map
