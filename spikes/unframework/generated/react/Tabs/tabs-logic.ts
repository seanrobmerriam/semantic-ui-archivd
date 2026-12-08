// Pure helpers shared by the compiled Tabs component and the <asu-tabs> custom element.
// No imports, so the Astro client script stays tiny.

export interface TabItem {
  /** Stable key, used in the generated tab and panel ids. */
  id: string;
  label: string;
  /** Plain-text panel content, used when no `panel` slot is given. */
  content?: string;
  disabled?: boolean;
}

/** The selected id: the requested one if it is enabled, else the first enabled item. */
export function resolveTab(items: ReadonlyArray<TabItem>, requested: string | undefined): string | undefined {
  const enabled = items.filter((item) => !item.disabled);
  return enabled.find((item) => item.id === requested)?.id ?? enabled[0]?.id;
}

/** APG automatic activation for a horizontal tablist. Undefined for keys it doesn't handle. */
export function nextTabIndex(key: string, current: number, length: number): number | undefined {
  if (length === 0) return undefined;
  switch (key) {
    case "ArrowRight":
      return (current + 1) % length;
    case "ArrowLeft":
      return (current - 1 + length) % length;
    case "Home":
      return 0;
    case "End":
      return length - 1;
    default:
      return undefined;
  }
}
