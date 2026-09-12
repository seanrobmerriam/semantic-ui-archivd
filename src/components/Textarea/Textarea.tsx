import { cn } from "@/lib/cn";
import type { TextareaHTMLAttributes } from "react";
import {
  textareaVariants,
  type TextareaVariantOptions,
} from "./textarea.variants";
import "../../styles/semantic.css";
import "./textarea.css";
export interface TextareaProps
  extends
    Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "children">,
    TextareaVariantOptions {
  wrapperClass?: string;
}
export default function Textarea({
  error,
  wrapperClass,
  rows = 3,
  ...attrs
}: TextareaProps) {
  return (
    <div className={cn("ui form asu-textarea", wrapperClass)}>
      <div className={textareaVariants({ error })}>
        <textarea
          {...attrs}
          rows={rows}
          aria-invalid={attrs["aria-invalid"] ?? (error ? true : undefined)}
        />
      </div>
    </div>
  );
}
