# Pagination

page, totalPages and hrefForPage(page) are required. label defaults to Pagination; siblingCount defaults to 1. Finite integers are clamped, totals <=0 render no page items, and gaps are noninteractive. siblingCount is capped at 100 to bound rendering.

No structured slots. Native nav attributes pass through. Current page uses aria-current=page; disabled previous/next omit href and use aria-disabled with tabindex=-1. Enabled links use native keyboard navigation.

## Astro

```astro
---
import Pagination from '@/components/Pagination/Pagination.astro';
---
<Pagination page={2} totalPages={10} hrefForPage={page => `/articles?page=${page}`} />
```

## React

```tsx
import Pagination from '@/components/Pagination/Pagination';

export default function Example() {
  return (<Pagination page={2} totalPages={10} hrefForPage={page => `/articles?page=${page}`} />);
}
```

## Verification

Review both framework sections at `/component-checks/pagination` at desktop and 375px widths. Check native attributes, visible keyboard focus where interactive, and reduced motion where animated. Relevant behavioral regressions live in `tests/components/`; run `npm run test:components`. Run `npm run check` and `npm run build` for typing and bundling.
