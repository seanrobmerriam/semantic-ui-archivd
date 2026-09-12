# Checkbox

Required `id`, `label`; `variant`: default (default), toggle, slider. Native input props except type are supported. `checked` / `defaultChecked` use native controlled/uncontrolled behavior in React and checked ?? defaultChecked initially in Astro. `disabled`: false. class/className target input and wrapperClass targets div.ui.checkbox. Native input + associated label preserve Space, form submission and reset.

## Astro

```astro
---
import Checkbox from './Checkbox.astro';
---
<form><Checkbox id="a-terms" name="terms" label="Accept terms" /><Checkbox id="a-disabled" label="Disabled" disabled /><Checkbox id="a-toggle" label="Toggle" variant="toggle" defaultChecked /><Checkbox id="a-slider" label="Slider" variant="slider" /><button type="reset">Reset</button></form>
```

## React

```tsx
import Checkbox from './Checkbox';
export default function Example() {
 return <><form><Checkbox id="r-terms" name="terms" label="Accept terms" /><Checkbox id="r-disabled" label="Disabled" disabled /><Checkbox id="r-toggle" label="Toggle" variant="toggle" defaultChecked /><Checkbox id="r-slider" label="Slider" variant="slider" /><button type="reset">Reset</button></form></>;
}
```

React native event props (onChange/onSubmit) require hydration in Astro. Astro controls use normal native browser events and work without client JavaScript. For React controlled values, supply onChange and update state; use defaultValue/defaultChecked for native reset behavior.

Verification fixture: `/component-checks/checkbox` includes labelled Astro and hydrated React sections. Browser verification covers native semantics and desktop/mobile rendering; see tests/components for relevant regressions.
