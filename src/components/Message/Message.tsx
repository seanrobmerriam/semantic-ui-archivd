import type { HTMLAttributes, ReactNode } from "react";
import {
  messageVariants,
  type MessageVariantOptions,
} from "./message.variants";
import "../../styles/semantic.css";
import "./message.css";

export interface MessageProps
  extends
    Omit<HTMLAttributes<HTMLDivElement>, keyof MessageVariantOptions>,
    MessageVariantOptions {
  header?: ReactNode;
}

export default function Message({
  variant = "default",
  compact,
  floating,
  attached,
  header,
  className,
  children,
  ...attrs
}: MessageProps) {
  const classes = messageVariants({
    variant,
    compact,
    floating,
    attached,
    className,
  });
  return (
    <div {...attrs} className={classes}>
      {header != null && <div className="header">{header}</div>}
      {children}
    </div>
  );
}
