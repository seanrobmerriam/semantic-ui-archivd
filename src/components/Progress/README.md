# Progress

label is required. value omitted/nonfinite means indeterminate; max defaults to 100 and invalid/nonpositive maxima become 100. Finite values clamp to 0..max. size defaults to md (sm/lg supported); color is optional Semantic palette; indicating defaults false.

No structured slots. Native attributes target role=progressbar; accessible label and values reflect normalized data. Indeterminate omits aria-valuenow. Width uses a scoped CSS custom property. Reduced motion stops animation.

## Astro

```astro
---
import Progress from '@/components/Progress/Progress.astro';
---
<Progress label="Upload" value={40} max={100} />
```

## React

```tsx
import Progress from '@/components/Progress/Progress';

export default function Example() {
  return (<Progress label="Upload" value={40} max={100} />);
}
```

## Verification

Review both framework sections at `/component-checks/progress` at desktop and 375px widths. Check native attributes, visible keyboard focus where interactive, and reduced motion where animated. Relevant behavioral regressions live in `tests/components/`; run `npm run test:components`. Run `npm run check` and `npm run build` for typing and bundling.
