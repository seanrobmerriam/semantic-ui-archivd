# Form

`state`: default (default), loading, success, warning, error; `size`: sm, md (default), lg; `inverted`: false. Loading exposes aria-busy and leaves controls enabled. Supply Semantic `field`/`fields` wrappers and fieldset/legend for groups. All native form attributes and React onSubmit are forwarded; submission is never intercepted.

## Astro

```astro
---
import Form from './Form.astro';
---
<Form action="/submit" method="post"><div class="field"><label for="a-email">Email</label><input id="a-email" name="email" type="email" required /></div><button type="submit">Submit</button></Form>
```

## React

```tsx
import Form from './Form';
export default function Example() {
 return <><Form action="/submit" method="post"><div className="field"><label htmlFor="r-email">Email</label><input id="r-email" name="email" type="email" required /></div><button type="submit">Submit</button></Form></>;
}
```

React native event props (onChange/onSubmit) require hydration in Astro. Astro controls use normal native browser events and work without client JavaScript. For React controlled values, supply onChange and update state; use defaultValue/defaultChecked for native reset behavior.

Verification fixture: `/component-checks/form` includes labelled Astro and hydrated React sections. Browser verification covers native semantics and desktop/mobile rendering; see tests/components for relevant regressions.
