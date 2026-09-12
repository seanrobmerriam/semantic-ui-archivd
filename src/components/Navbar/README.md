# Navbar

variant: default, secondary, pointing, tabular, text; size: md, sm, lg; position: static, top, bottom; optional Semantic color. inverted, borderless, compact, fluid, stackable default false. Native nav attributes pass through; aria-label defaults to Primary navigation.

brand/start/default/end slots map to brand/start/children/end React props. Start and default items remain direct children; end uses a right menu. Use real anchors with class=item and aria-current=page for the current route. Native Tab navigation, focus-visible, responsive stackable layout.

## Astro

```astro
---
import Navbar from '@/components/Navbar/Navbar.astro';
---
<Navbar variant="secondary" stackable><a class="item" href="/" aria-current="page">Home</a></Navbar>
```

## React

```tsx
import Navbar from '@/components/Navbar/Navbar';

export default function Example() {
  return (<Navbar variant="secondary" stackable><a className="item" href="/" aria-current="page">Home</a></Navbar>);
}
```

## Verification

Review both framework sections at `/component-checks/navbar` at desktop and 375px widths. Check native attributes, visible keyboard focus where interactive, and reduced motion where animated. Relevant behavioral regressions live in `tests/components/`; run `npm run test:components`. Run `npm run check` and `npm run build` for typing and bundling.
