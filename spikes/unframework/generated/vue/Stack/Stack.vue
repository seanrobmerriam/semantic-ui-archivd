<script setup lang="ts">
import type { IntrinsicElementAttributes } from "vue";

export type StackElement = "div" | "section" | "article" | "aside" | "ul" | "ol";

export type StackSpace = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12;

export type StackAlign = "start" | "center" | "end" | "stretch";

export interface StackProps {
  /** Element to render. Never defaults to a landmark. (`as` is reserved by Unframework: UF2003.) */
  element?: StackElement;
  /** Gap between children, as a step on the --asu-space-* scale. */
  gap?: StackSpace;
  /** Cross-axis alignment of the children. */
  align?: StackAlign;
}

const {
  element = "div",
  gap = 4,
  align = "stretch",
} = defineProps<
  StackProps &
    /* @vue-ignore */ Omit<
      IntrinsicElementAttributes["div"] &
        IntrinsicElementAttributes["section"] &
        IntrinsicElementAttributes["article"] &
        IntrinsicElementAttributes["aside"] &
        IntrinsicElementAttributes["ul"] &
        IntrinsicElementAttributes["ol"],
      "element" | "gap" | "align"
    >
>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <component
    :is="element"
    class="stack"
    :data-gap="String(gap)"
    :data-align="align"
    :role="element === 'ul' || element === 'ol' ? 'list' : undefined"
    data-uf-9e6f5c3c=""
  >
    <slot />
  </component>
</template>

<style src="./Stack.uf.tsx.css"></style>
