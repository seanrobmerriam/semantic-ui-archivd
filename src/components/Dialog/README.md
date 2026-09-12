# Dialog

id/title required; description optional; confirmLabel Confirm, cancelLabel Cancel, destructive false. open/defaultOpen/closeOnBackdrop and React onOpenChange follow Modal. React onConfirm fires once before requesting close. Astro emits bubbling asu:confirm on the dialog before closing.

Default slot / children supplies body. Composes Modal and Button; Cancel receives initial focus. Description is associated through aria-describedby. Escape and Cancel never confirm. React requires hydration.

## Astro

```astro
---
import Dialog from '@/components/Dialog/Dialog.astro';
---
<button data-asu-modal-open="remove">Remove item</button>
<Dialog id="remove" title="Remove item?" description="This cannot be undone." destructive />
```

## React

```tsx
import { useState } from 'react';
import Dialog from '@/components/Dialog/Dialog';

export default function Example() {
  const [open, setOpen] = useState(false);
  return <>
    <button onClick={() => setOpen(true)}>Open</button>
    <Dialog id="example" title="Remove item?" description="This cannot be undone." destructive onConfirm={() => console.log("Confirmed")} open={open} onOpenChange={setOpen}>Remove the selected item.</Dialog>
  </>;
}
```

When embedding the React example in Astro, import its Example.tsx wrapper and render `<Example client:load />`.

## Verification

Review both framework sections at `/component-checks/dialog` at desktop and 375px widths. Check native attributes, visible keyboard focus where interactive, and reduced motion where animated. Relevant behavioral regressions live in `tests/components/`; run `npm run test:components`. Run `npm run check` and `npm run build` for typing and bundling.
