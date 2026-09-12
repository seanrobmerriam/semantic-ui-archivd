# Modal

id/title required; open optional; defaultOpen false; closeOnBackdrop true. Native dialog attributes pass through. React supports controlled open/onOpenChange or uncontrolled defaultOpen. Astro emits bubbling asu:openchange with detail.open.

Default/actions slots map to children/actions React props. Native showModal provides focus containment, Escape, background inertness and trigger focus return. Astro button[data-asu-modal-open="id"] opens; button[data-asu-modal-close] closes the ancestor. React requires hydration.

## Astro

```astro
---
import Modal from '@/components/Modal/Modal.astro';
---
<button data-asu-modal-open="help">Open help</button>
<Modal id="help" title="Help">Contact support.<button slot="actions" data-asu-modal-close>Close</button></Modal>
```

## React

```tsx
import { useState } from 'react';
import Modal from '@/components/Modal/Modal';

export default function Example() {
  const [open, setOpen] = useState(false);
  return <>
    <button onClick={() => setOpen(true)}>Open</button>
    <Modal id="example" title="Help" open={open} onOpenChange={setOpen} actions={<button data-asu-modal-close>Close</button>}>Contact support.</Modal>
  </>;
}
```

When embedding the React example in Astro, import its Example.tsx wrapper and render `<Example client:load />`.

## Verification

Review both framework sections at `/component-checks/modal` at desktop and 375px widths. Check native attributes, visible keyboard focus where interactive, and reduced motion where animated. Relevant behavioral regressions live in `tests/components/`; run `npm run test:components`. Run `npm run check` and `npm run build` for typing and bundling.
