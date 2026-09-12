# Accordion

items: {id,title,content,disabled?}[]; IDs unique within instance. multiple defaults false; defaultOpenIds defaults empty and excludes disabled/unknown IDs. Content strings are escaped.

No structured slots. Native attributes target the root. Details/summary provides Enter/Space operation; disabled summaries cannot toggle. Only one item opens unless multiple is true. React requires hydration when used in Astro.

## Astro

```astro
---
import Accordion from '@/components/Accordion/Accordion.astro';
---
<Accordion items={[{id:"shipping",title:"Shipping",content:"Ships tomorrow."}]} />
```

## React

```tsx
import Accordion from '@/components/Accordion/Accordion';

export default function Example() {
  return (<Accordion items={[{id:"shipping",title:"Shipping",content:"Ships tomorrow."}]} />);
}
```

When embedding the React example in Astro, import its Example.tsx wrapper and render `<Example client:load />`.

## Verification

Review both framework sections at `/component-checks/accordion` at desktop and 375px widths. Check native attributes, visible keyboard focus where interactive, and reduced motion where animated. Relevant behavioral regressions live in `tests/components/`; run `npm run test:components`. Run `npm run check` and `npm run build` for typing and bundling.
