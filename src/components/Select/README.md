# Select

Required `options`: {value, label, disabled?}[]. `placeholder` adds an empty option disabled when required. `multiple`: false; value/defaultValue accept a string or array (array for multiple). Astro selects initial options; React forwards native controlled/uncontrolled props. Native attributes and class/className target select; wrapperClass targets div.ui.form. Label externally. Options are escaped text.

## Astro

```astro
---
import Select from './Select.astro';
---
<form><label for="a-size">Size</label><Select id="a-size" name="size" placeholder="Choose size" required options={[{value:"sm",label:"Small"},{value:"lg",label:"Large"},{value:"xxl",label:"Disabled",disabled:true}]} /><Select aria-label="Multiple" name="many" multiple options={[{value:"one",label:"One"},{value:"two",label:"Two"}]} value={["one"]} /><button type="reset">Reset</button></form>
```

## React

```tsx
import Select from './Select';
export default function Example() {
 return <><form><label htmlFor="r-size">Size</label><Select id="r-size" name="size" placeholder="Choose size" required options={[{value:"sm",label:"Small"},{value:"lg",label:"Large"},{value:"xxl",label:"Disabled",disabled:true}]} /><Select aria-label="Multiple" name="many" multiple options={[{value:"one",label:"One"},{value:"two",label:"Two"}]} defaultValue={["one"]} /><button type="reset">Reset</button></form></>;
}
```

React native event props (onChange/onSubmit) require hydration in Astro. Astro controls use normal native browser events and work without client JavaScript. For React controlled values, supply onChange and update state; use defaultValue/defaultChecked for native reset behavior.

Verification fixture: `/component-checks/select` includes labelled Astro and hydrated React sections. Browser verification covers native semantics and desktop/mobile rendering; see tests/components for relevant regressions.
