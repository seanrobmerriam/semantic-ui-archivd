<script setup lang="ts">
import { computed, useId } from "vue";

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

const {
  label,
  description = undefined,
  error = undefined,
  variant = "checkbox",
  inputId = undefined,
  name = undefined,
  value = "on",
  disabled = false,
  required = false,
} = defineProps<CheckboxProps>();
const emit = defineEmits<{ change: [checked: boolean] }>();
const checked = defineModel<boolean>("checked", { default: false });

const generatedId = `uf-id-${useId()}`;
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
</script>

<template>
  <div
    class="checkbox"
    :data-variant="variant"
    :data-invalid="error ? 'true' : undefined"
    data-uf-e24682f4=""
  >
    <input
      :id="id"
      v-model="checked"
      class="control"
      type="checkbox"
      :role="variant === 'switch' ? 'switch' : undefined"
      :name="name"
      :value="value"
      :disabled="disabled"
      :required="required"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="describedBy"
      data-uf-e24682f4=""
      @change="onChange"
    />
    <label class="label" :for="id" data-uf-e24682f4="">{{ label }}</label>
    <p
      v-if="description"
      :id="descriptionId"
      class="description"
      data-uf-e24682f4=""
    >{{ description }}</p>
    <p v-if="error" :id="errorId" class="error" data-uf-e24682f4="">{{ error }}</p>
  </div>
</template>

<style src="./Checkbox.uf.tsx.css"></style>
