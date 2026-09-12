# Input

`size`: sm, md (default), lg; `nativeSize`: native numeric input size; `fluid`, `loading`, `error`: false. Native attributes and class/className target the input; wrapperClass targets div.ui.input. `leading` and `trailing` slots correspond to ReactNode props. Use external label for=id. Loading/error supply aria-busy/aria-invalid unless overridden.

## Astro

```astro
---
import Input from './Input.astro';
---
<form><label for="a-email">Email</label><Input id="a-email" name="email" type="email" required /><Input aria-label="Busy" loading error nativeSize={12} /><Input aria-label="Disabled" disabled /><button type="reset">Reset</button></form>
```

## React

```tsx
import Input from './Input';
export default function Example() {
 return <><form><label htmlFor="r-email">Email</label><Input id="r-email" name="email" type="email" required /><Input aria-label="Busy" loading error nativeSize={12} /><Input aria-label="Disabled" disabled /><button type="reset">Reset</button></form></>;
}
```

React native event props (onChange/onSubmit) require hydration in Astro. Astro controls use normal native browser events and work without client JavaScript. For React controlled values, supply onChange and update state; use defaultValue/defaultChecked for native reset behavior.

Verification fixture: `/component-checks/input` includes labelled Astro and hydrated React sections. Browser verification covers native semantics and desktop/mobile rendering; see tests/components for relevant regressions.
