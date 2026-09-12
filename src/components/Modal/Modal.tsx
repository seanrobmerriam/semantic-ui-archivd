import {
  useEffect,
  useRef,
  useState,
  type DialogHTMLAttributes,
  type ReactNode,
} from "react";
import { modalVariants } from "./modal.variants";
import "../../styles/semantic.css";
import "./modal.css";
export interface ModalProps extends Omit<
  DialogHTMLAttributes<HTMLDialogElement>,
  "title" | "open"
> {
  id: string;
  title: string;
  open?: boolean;
  defaultOpen?: boolean;
  closeOnBackdrop?: boolean;
  onOpenChange?: (open: boolean) => void;
  actions?: ReactNode;
}
export default function Modal({
  id,
  title,
  open,
  defaultOpen = false,
  closeOnBackdrop = true,
  onOpenChange,
  actions,
  children,
  className,
  onCancel,
  onClose,
  onClick,
  ...attrs
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open ?? internalOpen;
  const currentOpen = useRef(isOpen);
  currentOpen.current = isOpen;
  const requestOpen = (value: boolean) => {
    if (open === undefined) setInternalOpen(value);
    onOpenChange?.(value);
  };
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      triggerRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      dialog.showModal();
    } else if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);
  useEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      if (dialog?.open) dialog.close();
      if (triggerRef.current?.isConnected) triggerRef.current.focus();
    };
  }, []);
  return (
    <dialog
      {...attrs}
      ref={dialogRef}
      id={id}
      className={modalVariants({ className })}
      aria-labelledby={`${id}-title`}
      onCancel={(event) => {
        onCancel?.(event);
        if (!event.defaultPrevented) {
          event.preventDefault();
          requestOpen(false);
        }
      }}
      onClose={(event) => {
        onClose?.(event);
        if (currentOpen.current) requestOpen(false);
        if (triggerRef.current?.isConnected) triggerRef.current.focus();
      }}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        const target = event.target;
        if (
          target instanceof Element &&
          target.closest("button[data-asu-modal-close]")
        )
          requestOpen(false);
        if (closeOnBackdrop && target === event.currentTarget) {
          const rect = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          )
            requestOpen(false);
        }
      }}
    >
      <div className="header" id={`${id}-title`}>
        {title}
      </div>
      <div className="content">{children}</div>
      {actions && <div className="actions">{actions}</div>}
    </dialog>
  );
}
