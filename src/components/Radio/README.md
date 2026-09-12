# Radio

Required `id`, `label`, `name`, `value`. Native input props except type are supported. `checked` / `defaultChecked` use native controlled/uncontrolled behavior in React and checked ?? defaultChecked initially in Astro. `disabled`: false. class/className target input; wrapperClass targets div.ui.radio.checkbox. Group by name inside fieldset/legend. Native arrows, submission and reset work without JavaScript.

## Astro

```astro
---
import Radio from './Radio.astro';
---
<form><fieldset><legend>Size</legend><Radio id="a-small" name="size" value="small" label="Small" defaultChecked /><Radio id="a-large" name="size" value="large" label="Large" /><Radio id="a-disabled" name="size" value="disabled" label="Disabled" disabled /></fieldset><button type="reset">Reset</button></form>
```

## React

```tsx
import Radio from './Radio';
export default function Example() {
 return <><form><fieldset><legend>Size</legend><Radio id="r-small" name="size" value="small" label="Small" defaultChecked /><Radio id="r-large" name="size" value="large" label="Large" /><Radio id="r-disabled" name="size" value="disabled" label="Disabled" disabled /></fieldset><button type="reset">Reset</button></form></>;
}
```

React native event props (onChange/onSubmit) require hydration in Astro. Astro controls use normal native browser events and work without client JavaScript. For React controlled values, supply onChange and update state; use defaultValue/defaultChecked for native reset behavior.

Verification fixture: `/component-checks/radio` includes labelled Astro and hydrated React sections. Browser verification covers native semantics and desktop/mobile rendering; see tests/components for relevant regressions.
