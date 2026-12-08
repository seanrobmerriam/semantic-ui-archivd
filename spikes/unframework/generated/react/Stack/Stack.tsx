import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import {
  type ComponentPropsWithoutRef,
  type DOMAttributes,
  type ReactNode,
  type Ref,
  useMemo,
} from "react";
import "./Stack.uf.tsx.css";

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

export interface StackSlots {
  children?: ReactNode;
}

export type StackAttributes = Omit<
  ComponentPropsWithoutRef<"div"> &
    ComponentPropsWithoutRef<"section"> &
    ComponentPropsWithoutRef<"article"> &
    ComponentPropsWithoutRef<"aside"> &
    ComponentPropsWithoutRef<"ul"> &
    ComponentPropsWithoutRef<"ol">,
  | "element"
  | "gap"
  | "align"
  | "children"
  | keyof DOMAttributes<HTMLDivElement | HTMLElement | HTMLUListElement | HTMLOListElement>
> &
  Omit<
    DOMAttributes<HTMLDivElement | HTMLElement | HTMLUListElement | HTMLOListElement>,
    "children" | "dangerouslySetInnerHTML"
  > & { ref?: Ref<HTMLDivElement | HTMLElement | HTMLUListElement | HTMLOListElement> };

export default function Stack({
  element = "div",
  gap = 4,
  align = "stretch",
  children,
  className,
  style,
  ref,
  ...attributes
}: StackProps & StackSlots & StackAttributes) {
  const rootRef = useMemo(() => mergeRefs(ref), [ref]);

  const Tag = element;

  return (
    <Tag
      className={cx("stack", className)}
      data-gap={String(gap)}
      data-align={align}
      role={element === "ul" || element === "ol" ? "list" : undefined}
      style={style}
      data-uf-9e6f5c3c=""
      ref={rootRef}
      {...attributes}
    >
      {children}
    </Tag>
  );
}
//# sourceMappingURL=Stack.tsx.map
