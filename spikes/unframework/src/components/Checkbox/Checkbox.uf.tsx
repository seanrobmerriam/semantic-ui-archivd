import { computed, defineEmits, defineModel, useId } from "@uxfront/unframework";

import "./Checkbox.css";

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
}: CheckboxProps) {
  const checked = defineModel<boolean>("checked", { default: false });
  const emit = defineEmits<{ change: [checked: boolean] }>();

  const generatedId = useId();
  const id = computed(() => inputId ?? generatedId);
  const descriptionId = computed(() => `${id.value}-description`);
  const errorId = computed(() => `${id.value}-error`);
  const describedBy = computed(() => {
    const ids = [description ? descriptionId.value : "", error ? errorId.value : ""];
    const joined = ids.filter((part) => part !== "").join(" ");
    return joined === "" ? undefined : joined;
  });

  function onChange(event: Event) {
    emit("change", (event.target as HTMLInputElement).checked);
  }

  return (
    <div class="checkbox" data-variant={variant} data-invalid={error ? "true" : undefined}>
      <input
        id={id.value}
        class="control"
        type="checkbox"
        role={variant === "switch" ? "switch" : undefined}
        name={name}
        value={value}
        v-model={checked.value}
        disabled={disabled}
        required={required}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy.value}
        onChange={onChange}
      />
      <label class="label" for={id.value}>
        {label}
      </label>
      {description ? (
        <p class="description" id={descriptionId.value}>
          {description}
        </p>
      ) : null}
      {error ? (
        <p class="error" id={errorId.value}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
