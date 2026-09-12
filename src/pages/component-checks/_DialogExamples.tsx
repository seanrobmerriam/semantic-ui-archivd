import { useState } from "react";
import Dialog from "../../components/Dialog/Dialog";
export default function DialogExamples() {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  return (
    <>
      <button onClick={() => setOpen(true)}>Remove item</button>
      <Dialog
        id="react-remove"
        title="Remove item?"
        description="Permanently delete this item."
        destructive
        open={open}
        onOpenChange={setOpen}
        onConfirm={() => setCount((count) => count + 1)}
      >
        Removal cannot be undone.
      </Dialog>
      <output role="status">{count} confirmations</output>
    </>
  );
}
