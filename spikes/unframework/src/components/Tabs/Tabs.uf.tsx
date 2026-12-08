import { computed, defineModel, defineSlots, onMounted, ref, useId, useTemplateRef } from "@uxfront/unframework";
import type { JSX } from "@uxfront/unframework/jsx-runtime";

import { nextTabIndex, resolveTab, type TabItem } from "./tabs-logic";
import "./Tabs.css";

export interface TabsProps {
  items: TabItem[];
  /** Accessible name of the tablist. */
  label: string;
  /** Initial tab when `value` isn't bound (uncontrolled). */
  defaultValue?: string;
  /** Overrides the generated id prefix for tabs and panels. */
  idPrefix?: string;
}

export default function Tabs({ items, label, defaultValue, idPrefix }: TabsProps) {
  const value = defineModel<string | undefined>("value");
  const slots = defineSlots<{ panel?(props: { item: TabItem }): JSX.Element }>();

  // False on the server and in the static Astro output: every panel stays visible until
  // a script (framework hydration, or <asu-tabs> for Astro) sets data-enhanced on the root.
  // Inactive panels are hidden by CSS only under [data-enhanced], since Unframework can't bind
  // `hidden` yet (UF1002).
  const enhanced = ref(false);
  onMounted(() => {
    enhanced.value = true;
  });

  const generatedId = useId();
  const base = computed(() => idPrefix ?? generatedId);
  const selected = computed(() => resolveTab(items, value.value ?? defaultValue));
  const tablist = useTemplateRef<HTMLElement>();

  function select(id: string) {
    value.value = id;
  }

  function onKeydown(event: KeyboardEvent, id: string) {
    const enabled = items.filter((item) => !item.disabled);
    const next = nextTabIndex(event.key, enabled.findIndex((item) => item.id === id), enabled.length);
    const target = next === undefined ? undefined : enabled[next];
    if (!target) return;
    event.preventDefault();
    value.value = target.id;
    tablist.value?.querySelector<HTMLElement>(`[data-value="${CSS.escape(target.id)}"]`)?.focus();
  }

  return (
    <div class="tabs" data-enhanced={enhanced.value ? "true" : undefined}>
      <div ref={tablist} class="list" role="tablist" aria-label={label}>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            class="tab"
            role="tab"
            id={`${base.value}-tab-${item.id}`}
            aria-controls={`${base.value}-panel-${item.id}`}
            aria-selected={item.id === selected.value ? "true" : "false"}
            tabindex={item.id === selected.value ? 0 : -1}
            disabled={item.disabled}
            data-value={item.id}
            onClick={() => select(item.id)}
            onKeydown={(event) => onKeydown(event, item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          class="panel"
          role="tabpanel"
          id={`${base.value}-panel-${item.id}`}
          aria-labelledby={`${base.value}-tab-${item.id}`}
          tabindex="0"
          data-state={item.id === selected.value ? "active" : "inactive"}
          data-value={item.id}
        >
          {slots.panel?.({ item }) ?? item.content}
        </div>
      ))}
    </div>
  );
}
