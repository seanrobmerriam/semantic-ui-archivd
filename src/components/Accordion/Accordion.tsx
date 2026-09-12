import { useRef, useState, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import {
  accordionVariants,
  initialOpenIds,
  type AccordionItem,
} from "./accordion.variants";
import "../../styles/semantic.css";
import "./accordion.css";
export interface AccordionProps extends HTMLAttributes<HTMLDivElement> {
  items: AccordionItem[];
  multiple?: boolean;
  defaultOpenIds?: string[];
}
export default function Accordion({
  items,
  multiple = false,
  defaultOpenIds = [],
  className,
  ...attrs
}: AccordionProps) {
  const [openIds, setOpenIds] = useState(() =>
    initialOpenIds(items, defaultOpenIds, multiple),
  );
  const currentIds = useRef(openIds);
  currentIds.current = openIds;
  const change = (id: string, open: boolean) => {
    const previous = currentIds.current;
    const next = open
      ? previous.includes(id)
        ? previous
        : multiple
          ? [...previous, id]
          : [id]
      : previous.filter((value) => value !== id);
    currentIds.current = next;
    setOpenIds(next);
  };
  return (
    <div {...attrs} className={accordionVariants({ className })}>
      {items.map((item) => (
        <details
          key={item.id}
          open={openIds.includes(item.id)}
          onToggle={(event) => {
            const open = event.currentTarget.open;
            if (open !== currentIds.current.includes(item.id))
              change(item.id, open);
          }}
        >
          <summary
            className={cn("title", openIds.includes(item.id) && "active")}
            aria-disabled={item.disabled || undefined}
            onClick={(event) => {
              event.preventDefault();
              if (!item.disabled)
                change(item.id, !currentIds.current.includes(item.id));
            }}
            onKeyDown={(event) => {
              if (item.disabled && (event.key === "Enter" || event.key === " "))
                event.preventDefault();
            }}
          >
            {item.title}
          </summary>
          <div className={cn("content", openIds.includes(item.id) && "active")}>
            {item.content}
          </div>
        </details>
      ))}
    </div>
  );
}
