# Tabs

id and items: {id,label,content,disabled?}[] required; item IDs unique. defaultValue selects an enabled item or falls back to the first enabled item. variant defaults tabular (default/pointing also supported).

No structured slots. Native attributes target the root. ArrowLeft/ArrowRight/Home/End activate enabled tabs with roving tabindex; Tab enters the active panel. IDs associate tabs and panels. Before enhancement all panels remain readable. React requires hydration when used in Astro.

## Astro

```astro
---
import Tabs from '@/components/Tabs/Tabs.astro';
---
<Tabs id="account-tabs" items={[{id:"overview",label:"Overview",content:"Account summary."},{id:"settings",label:"Settings",content:"Preferences."}]} />
```

## React

```tsx
import Tabs from '@/components/Tabs/Tabs';

export default function Example() {
  return (<Tabs id="account-tabs" items={[{id:"overview",label:"Overview",content:"Account summary."},{id:"settings",label:"Settings",content:"Preferences."}]} />);
}
```

When embedding the React example in Astro, import its Example.tsx wrapper and render `<Example client:load />`.

## Verification

Review both framework sections at `/component-checks/tabs` at desktop and 375px widths. Check native attributes, visible keyboard focus where interactive, and reduced motion where animated. Relevant behavioral regressions live in `tests/components/`; run `npm run test:components`. Run `npm run check` and `npm run build` for typing and bundling.
