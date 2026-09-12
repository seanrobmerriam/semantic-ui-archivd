# Textarea

`rows`: 3; `error`: false; `value` / `defaultValue`: initial text in Astro, native controlled/uncontrolled values in React. Native attributes and class/className target textarea; wrapperClass targets div.ui.form. The field wrapper receives the error class. Text is escaped; children are not accepted in React. Label externally with for=id.

## Astro

```astro
---
import Textarea from './Textarea.astro';
---
<form><label for="a-notes">Notes</label><Textarea id="a-notes" name="notes" rows={4} value={"First line\n<script>escaped</script>"} required /><Textarea aria-label="Disabled" disabled /><button type="reset">Reset</button></form>
```

## React

```tsx
import Textarea from './Textarea';
export default function Example() {
 return <><form><label htmlFor="r-notes">Notes</label><Textarea id="r-notes" name="notes" rows={4} defaultValue={"First line\n<script>escaped</script>"} required /><Textarea aria-label="Disabled" disabled /><button type="reset">Reset</button></form></>;
}
```

React native event props (onChange/onSubmit) require hydration in Astro. Astro controls use normal native browser events and work without client JavaScript. For React controlled values, supply onChange and update state; use defaultValue/defaultChecked for native reset behavior.

Verification fixture: `/component-checks/textarea` includes labelled Astro and hydrated React sections. Browser verification covers native semantics and desktop/mobile rendering; see tests/components for relevant regressions.
