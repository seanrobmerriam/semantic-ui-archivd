import { useState } from "react";
import Modal from "../../components/Modal/Modal";
export default function ModalExamples() {
  const [open, setOpen] = useState(false);
  const [second, setSecond] = useState(false);
  const [mounted, setMounted] = useState(false);
  return (
    <>
      <button onClick={() => setMounted(true)}>Open uncontrolled</button>
      {mounted && (
        <Modal
          id="react-uncontrolled"
          title="Uncontrolled"
          defaultOpen
          actions={
            <button onClick={() => setMounted(false)}>Unmount modal</button>
          }
        >
          Uncontrolled body
        </Modal>
      )}
      <button onClick={() => setOpen(true)}>Open help</button>
      <Modal
        id="react-help"
        title="Help"
        open={open}
        onOpenChange={setOpen}
        actions={<button data-asu-modal-close>Close</button>}
      >
        Contact support.
        <input aria-label="Message" />
      </Modal>
      <button onClick={() => setSecond(true)}>Open second</button>
      <Modal
        id="react-second"
        title="Second"
        open={second}
        onOpenChange={setSecond}
        closeOnBackdrop={false}
        actions={<button data-asu-modal-close>Close</button>}
      >
        Backdrop stays open.
      </Modal>
      <button onClick={() => setOpen(false)}>Controlled close</button>
    </>
  );
}
