import { useEffect, useState, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import {
  tabsVariants,
  tabsMenuVariants,
  initialTab,
  nextTabIndex,
  type TabsItem,
  type TabsVariant,
} from "./tabs.variants";
import "../../styles/semantic.css";
import "./tabs.css";
export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  id: string;
  items: TabsItem[];
  defaultValue?: string;
  variant?: TabsVariant;
}
export default function Tabs({
  id,
  items,
  defaultValue,
  variant = "tabular",
  className,
  ...attrs
}: TabsProps) {
  const [value, setValue] = useState(() => initialTab(items, defaultValue));
  const [enhanced, setEnhanced] = useState(false);
  useEffect(() => setEnhanced(true), []);
  const selected = initialTab(items, value);
  return (
    <div {...attrs} id={id} className={tabsVariants({ variant, className })}>
      <div
        className={tabsMenuVariants(variant)}
        role="tablist"
        aria-label={attrs["aria-label"] ?? "Tabs"}
      >
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={cn("item", item.id === selected && "active")}
            role="tab"
            id={`${id}-tab-${item.id}`}
            aria-controls={`${id}-panel-${item.id}`}
            aria-selected={item.id === selected}
            disabled={item.disabled}
            tabIndex={item.id === selected ? 0 : -1}
            onClick={() => setValue(item.id)}
            onKeyDown={(event) => {
              const enabled = items.filter((item) => !item.disabled);
              const next = nextTabIndex(
                event.key,
                enabled.findIndex((tab) => tab.id === item.id),
                enabled.length,
              );
              if (next !== undefined && enabled[next]) {
                event.preventDefault();
                setValue(enabled[next].id);
                document
                  .getElementById(`${id}-tab-${enabled[next].id}`)
                  ?.focus();
              }
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          className="ui segment"
          role="tabpanel"
          id={`${id}-panel-${item.id}`}
          aria-labelledby={`${id}-tab-${item.id}`}
          hidden={enhanced && selected !== item.id}
          tabIndex={0}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
