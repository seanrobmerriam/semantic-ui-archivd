// Behaviour for the static Astro output of Tabs. Unframework's Astro target renders markup only
// (no state, listeners or scripts), so this element supplies what React and Vue get from their
// own runtimes. It reads and writes the same contract the compiled markup renders:
//   root .tabs[data-enhanced], [role=tab][aria-selected][tabindex][data-value],
//   [role=tabpanel][data-state=active|inactive][data-value]
// and the component's scoped CSS styles that state, so nothing here touches styling.
import { nextTabIndex, resolveTab } from "../components/Tabs/tabs-logic";

export interface AsuTabsChangeDetail {
  value: string;
}

export class AsuTabsElement extends HTMLElement {
  #controller: AbortController | undefined;

  get #root(): HTMLElement | null {
    return this.querySelector<HTMLElement>(":scope > .tabs");
  }

  get #tabs(): HTMLButtonElement[] {
    return Array.from(this.#root?.querySelectorAll<HTMLButtonElement>(":scope > [role=tablist] > [role=tab]") ?? []);
  }

  get #panels(): HTMLElement[] {
    return Array.from(this.#root?.querySelectorAll<HTMLElement>(":scope > [role=tabpanel]") ?? []);
  }

  /** The selected tab's id, as in the component's `value` model. */
  get value(): string | undefined {
    return this.#tabs.find((tab) => tab.getAttribute("aria-selected") === "true")?.dataset.value;
  }

  set value(id: string | undefined) {
    this.#select(id, { focus: false, notify: false });
  }

  connectedCallback(): void {
    const root = this.#root;
    // A root that's already enhanced belongs to a framework (or to an earlier connect).
    if (!root || root.hasAttribute("data-enhanced")) return;

    this.#controller = new AbortController();
    const { signal } = this.#controller;
    const tablist = root.querySelector<HTMLElement>(":scope > [role=tablist]");

    tablist?.addEventListener(
      "click",
      (event) => {
        const tab = (event.target as Element).closest<HTMLButtonElement>("[role=tab]");
        if (tab && !tab.disabled) this.#select(tab.dataset.value, { focus: false, notify: true });
      },
      { signal },
    );

    tablist?.addEventListener(
      "keydown",
      (event) => {
        const enabled = this.#tabs.filter((tab) => !tab.disabled);
        const current = enabled.indexOf(event.target as HTMLButtonElement);
        const next = nextTabIndex(event.key, current, enabled.length);
        const target = next === undefined ? undefined : enabled[next];
        if (current === -1 || !target) return;
        event.preventDefault();
        this.#select(target.dataset.value, { focus: true, notify: true });
      },
      { signal },
    );

    // The server render already chose the initial tab (value or defaultValue); keep it.
    this.#select(this.value, { focus: false, notify: false });
    root.setAttribute("data-enhanced", "true");
  }

  disconnectedCallback(): void {
    this.#controller?.abort();
    this.#controller = undefined;
    // Leave the markup enhanced-free so a move in the DOM reconnects cleanly.
    this.#root?.removeAttribute("data-enhanced");
  }

  #select(requested: string | undefined, { focus, notify }: { focus: boolean; notify: boolean }): void {
    const tabs = this.#tabs;
    const items = tabs.map((tab) => ({ id: tab.dataset.value ?? "", label: "", disabled: tab.disabled }));
    const id = resolveTab(items, requested);
    if (id === undefined) return;
    const changed = id !== this.value;

    for (const tab of tabs) {
      const selected = tab.dataset.value === id;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focus) tab.focus();
    }
    for (const panel of this.#panels) {
      panel.dataset.state = panel.dataset.value === id ? "active" : "inactive";
    }
    if (changed && notify) {
      this.dispatchEvent(
        new CustomEvent<AsuTabsChangeDetail>("asu-tabs-change", { bubbles: true, detail: { value: id } }),
      );
    }
  }
}

if (!customElements.get("asu-tabs")) customElements.define("asu-tabs", AsuTabsElement);

declare global {
  interface HTMLElementTagNameMap {
    "asu-tabs": AsuTabsElement;
  }
}
