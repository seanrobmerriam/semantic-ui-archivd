# Card

variant: default, raised, outline, flat; as: article (default), div; color: Semantic palette; fluid and centered default false. href selects an anchor. External target/rel defaults match Button and can be overridden. Native anchor attributes pass through. Linked cards must not contain nested links or controls.

image, header, meta, default, extra slots map to image/header/meta/children/extra React props. Empty regions are omitted; the default content is the description. Linked cards support native keyboard focus.

## Astro

```astro
---
import Card from '@/components/Card/Card.astro';
---
<Card variant="raised" fluid>Account overview</Card>
```

## React

```tsx
import Card from '@/components/Card/Card';

export default function Example() {
  return (<Card variant="raised" fluid>Account overview</Card>);
}
```

## Verification

Review both framework sections at `/component-checks/card` at desktop and 375px widths. Check native attributes, visible keyboard focus where interactive, and reduced motion where animated. Relevant behavioral regressions live in `tests/components/`; run `npm run test:components`. Run `npm run check` and `npm run build` for typing and bundling.
