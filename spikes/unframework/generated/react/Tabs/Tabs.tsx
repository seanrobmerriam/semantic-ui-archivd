import { cx } from "../_unframework/cx";
import { type TabItem, nextTabIndex, resolveTab } from "./tabs-logic";
import {
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useEffectEvent,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import "./Tabs.uf.tsx.css";

export interface TabsProps {
  items: TabItem[];
  /** Accessible name of the tablist. */
  label: string;
  /** Initial tab when `value` isn't bound (uncontrolled). */
  defaultValue?: string;
  /** Overrides the generated id prefix for tabs and panels. */
  idPrefix?: string;
}

export interface TabsModels {
  value?: string | undefined;
  onValueChange?: (value: string | undefined | undefined) => void;
}

export interface TabsSlots {
  renderPanel?: (props: { item: TabItem }) => ReactNode;
}

export type TabsAttributes = Omit<
  ComponentPropsWithRef<"div">,
  | "items"
  | "label"
  | "defaultValue"
  | "idPrefix"
  | "value"
  | "onValueChange"
  | "renderPanel"
  | "children"
>;

export default function Tabs({
  items,
  label,
  defaultValue,
  idPrefix,
  value: valueProp,
  onValueChange,
  renderPanel,
  className,
  style,
  ...attributes
}: TabsProps & TabsModels & TabsSlots & TabsAttributes) {
  const [localValue, setLocalValue] = useState<{ value: string | undefined | undefined }>({
    value: undefined,
  });
  const value = valueProp === undefined ? localValue.value : valueProp;
  const valueRef = useRef(value);

  useLayoutEffect(() => {
    valueRef.current = value;
  });

  const [enhanced, setEnhanced] = useState(false);
  const enhancedRef = useRef(enhanced);

  const onMount = useEffectEvent(() => {
    enhancedRef.current = true;
    setEnhanced(enhancedRef.current);
  });
  useEffect(() => {
    onMount();
  }, []);

  const generatedId = `uf-id-${useId()}`;
  const base = useMemo(() => idPrefix ?? generatedId, [idPrefix, generatedId]);
  const selected = useMemo(
    () => resolveTab(items, value ?? defaultValue),
    [items, value, defaultValue],
  );
  const tablist = useRef<HTMLElement>(null);

  function select(id: string) {
    valueRef.current = id;
    setLocalValue({ value: valueRef.current });
    onValueChange?.(valueRef.current);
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
    valueRef.current = target.id;
    setLocalValue({ value: valueRef.current });
    onValueChange?.(valueRef.current);
    tablist.current?.querySelector<HTMLElement>(`[data-value="${CSS.escape(target.id)}"]`)?.focus();
  }

  return (
    <div
      className={cx("tabs", className)}
      data-enhanced={enhanced ? "true" : undefined}
      style={style}
      data-uf-d1e9859e=""
      {...attributes}
    >
      <div
        ref={(element) => {
          tablist.current = element;
        }}
        className="list"
        role="tablist"
        aria-label={label}
        data-uf-d1e9859e=""
      >
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="tab"
            role="tab"
            id={`${base}-tab-${item.id}`}
            aria-controls={`${base}-panel-${item.id}`}
            aria-selected={item.id === selected ? "true" : "false"}
            tabIndex={item.id === selected ? 0 : -1}
            disabled={item.disabled}
            data-value={item.id}
            onClick={() => select(item.id)}
            onKeyDown={(event) => onKeydown(event, item.id)}
            data-uf-d1e9859e=""
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          className="panel"
          role="tabpanel"
          id={`${base}-panel-${item.id}`}
          aria-labelledby={`${base}-tab-${item.id}`}
          tabIndex={0}
          data-state={item.id === selected ? "active" : "inactive"}
          data-value={item.id}
          data-uf-d1e9859e=""
        >
          {renderPanel?.({ item }) ?? item.content}
        </div>
      ))}
    </div>
  );
}
//# sourceMappingURL=Tabs.tsx.map
