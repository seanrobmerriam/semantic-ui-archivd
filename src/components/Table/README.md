# Table

`celled`, `striped`, `compact`, `selectable`, `inverted`, `stackable`: false. `color`: Semantic color name. stackable=false adds unstackable; true enables Semantic mobile stacking. Native table attributes pass through. caption/head/foot slots (ReactNode props) create caption/thead/tfoot; default content must include tbody. Supply tr/th/td and scope. No div wrappers or sorting behavior.

## Astro

```astro
---
import Table from './Table.astro';
---
<Table celled striped stackable><Fragment slot="caption">Inventory</Fragment><tr slot="head"><th scope="col">Item</th><th scope="col">Count</th></tr><tbody><tr><th scope="row">Apples</th><td>3</td></tr></tbody><tr slot="foot"><td colspan="2">One item</td></tr></Table><Table><tbody /></Table>
```

## React

```tsx
import Table from './Table';
export default function Example() {
 return <><Table celled striped stackable caption="Inventory" head={<tr><th scope="col">Item</th><th scope="col">Count</th></tr>} foot={<tr><td colSpan={2}>One item</td></tr>}><tbody><tr><th scope="row">Apples</th><td>3</td></tr></tbody></Table><Table><tbody /></Table></>;
}
```

React native event props (onChange/onSubmit) require hydration in Astro. Astro controls use normal native browser events and work without client JavaScript. For React controlled values, supply onChange and update state; use defaultValue/defaultChecked for native reset behavior.

Verification fixture: `/component-checks/table` includes labelled Astro and hydrated React sections. Browser verification covers native semantics and desktop/mobile rendering; see tests/components for relevant regressions.
