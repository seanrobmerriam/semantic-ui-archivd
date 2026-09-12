# Grid

columns?: 1..16; stackable, doubling, divided, relaxed?: boolean; centered?: boolean.

All boolean variants default to false unless stated above. Omitted sizes use the native default; `sm` and `lg` map to `small` and `large`. Native attributes pass through; use `class` in Astro and `className` in React. Custom options are consumed before rendering.

Render div.ui.grid; map column counts explicitly one through sixteen plus column. Consumer children use div.column and optional div.row; docs show both frameworks. Do not add 16 separate subcomponents.

## Astro

```astro
---
import Grid from './src/components/Grid/Grid.astro';
---
<Grid columns={2} stackable><div class="column">Left</div><div class="column">Right</div></Grid>
```

## React

```tsx
import Grid from './src/components/Grid/Grid';

export default function Example() {
  return (<Grid columns={2} stackable><div className="column">Left</div><div className="column">Right</div></Grid>);
}
```

Paths above assume an example at the repository root; adjust the relative path for your file. No client JavaScript is required for the Astro component. React supports native event callbacks; hydrate its island when using callbacks in Astro.

## Verification fixture

`/component-checks/grid` contains separately labelled Astro and React sections, including the contract example and additional states. Check both at desktop and 375px widths. Check 1/3/16 column class mappings, direct-child columns, row grouping, and stackable layout at 375px.

Static markup and variant checks belong in this fixture; no implementation-mirroring test is added.

Direct children are `div.column`, optionally grouped inside `div.row`. React uses `className="column"` and `className="row"`. Numeric column counts map explicitly to Semantic words one through sixteen.
