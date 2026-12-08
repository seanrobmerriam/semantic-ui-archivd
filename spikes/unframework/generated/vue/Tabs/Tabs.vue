<script setup lang="ts">
import { type TabItem, nextTabIndex, resolveTab } from "./tabs-logic";
import { computed, onMounted, ref, useId, useTemplateRef } from "vue";

export interface TabsProps {
  items: TabItem[];
  /** Accessible name of the tablist. */
  label: string;
  /** Initial tab when `value` isn't bound (uncontrolled). */
  defaultValue?: string;
  /** Overrides the generated id prefix for tabs and panels. */
  idPrefix?: string;
}

const { items, label, defaultValue = undefined, idPrefix = undefined } = defineProps<TabsProps>();
defineSlots<{ panel?(props: { item: TabItem }): unknown }>();
const value = defineModel<string | undefined | undefined>("value", { default: undefined });

const enhanced = ref(false);

onMounted(() => {
  enhanced.value = true;
});

const generatedId = `uf-id-${useId()}`;
const base = computed(() => idPrefix ?? generatedId);
const selected = computed(() => resolveTab(items, value.value ?? defaultValue));
const tablist = useTemplateRef<HTMLElement>("tablist");

function select(id: string) {
  value.value = id;
}

function onKeydown(event: KeyboardEvent, id: string) {
  const enabled = items.filter((item) => !item.disabled);
  const next = nextTabIndex(
    event.key,
    enabled.findIndex((item) => item.id === id),
    enabled.length,
  );
  const target = next === undefined ? undefined : enabled[next];
  if (!target) return;
  event.preventDefault();
  value.value = target.id;
  tablist.value?.querySelector<HTMLElement>(`[data-value="${CSS.escape(target.id)}"]`)?.focus();
}
</script>

<template>
  <div class="tabs" :data-enhanced="enhanced ? 'true' : undefined" data-uf-d1e9859e="">
    <div ref="tablist" class="list" role="tablist" :aria-label="label" data-uf-d1e9859e="">
      <button
        v-for="item in items"
        :id="`${base}-tab-${item.id}`"
        :key="item.id"
        type="button"
        class="tab"
        role="tab"
        :aria-controls="`${base}-panel-${item.id}`"
        :aria-selected="item.id === selected ? 'true' : 'false'"
        :tabindex="item.id === selected ? 0 : -1"
        :disabled="item.disabled"
        :data-value="item.id"
        data-uf-d1e9859e=""
        @click="select(item.id)"
        @keydown="(event) => onKeydown(event, item.id)"
      >{{ item.label }}</button>
    </div>
    <div
      v-for="item in items"
      :id="`${base}-panel-${item.id}`"
      :key="item.id"
      class="panel"
      role="tabpanel"
      :aria-labelledby="`${base}-tab-${item.id}`"
      tabindex="0"
      :data-state="item.id === selected ? 'active' : 'inactive'"
      :data-value="item.id"
      data-uf-d1e9859e=""
    >
      <slot name="panel" :item="item">{{ item.content }}</slot>
    </div>
  </div>
</template>

<style src="./Tabs.uf.tsx.css"></style>
