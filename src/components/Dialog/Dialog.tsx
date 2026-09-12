import { useState } from "react";
import Modal, { type ModalProps } from "../Modal/Modal";
import Button from "../Button/Button";
import { dialogVariants } from "./dialog.variants";
import "../../styles/semantic.css";
import "./dialog.css";
export interface DialogProps extends Omit<ModalProps, "actions"> {
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm?: () => void;
}
export default function Dialog({
  id,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive = false,
  open,
  defaultOpen = false,
  onOpenChange,
  onConfirm,
  children,
  className,
  ...attrs
}: DialogProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const change = (value: boolean) => {
    if (open === undefined) setInternalOpen(value);
    onOpenChange?.(value);
  };
  return (
    <Modal
      {...attrs}
      id={id}
      title={title}
      className={dialogVariants({ className })}
      open={open ?? internalOpen}
      onOpenChange={change}
      aria-describedby={
        attrs["aria-describedby"] ??
        (description ? `${id}-description` : undefined)
      }
      actions={
        <>
          <Button variant="secondary" autoFocus onClick={() => change(false)}>
            {cancelLabel}
          </Button>
          <Button
            variant={destructive ? "destructive" : "primary"}
            onClick={() => {
              onConfirm?.();
              change(false);
            }}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      {description && <p id={`${id}-description`}>{description}</p>}
      {children}
    </Modal>
  );
}
