// Tremor Raw Textarea [v0.0.1]

import React from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { cx, focusInput, hasErrorInput } from "@/shared/lib/utils";

const textareaStyles = tv({
  base: [
    // base
    "flex min-h-[4rem] w-full rounded-md border px-3 py-2 shadow-sm outline-none transition sm:text-sm",
    // border color
    "border-input",
    // text color
    "text-foreground",
    // placeholder color
    "placeholder-muted-foreground",
    // background color
    "bg-background",
    // disabled
    "disabled:opacity-50 disabled:cursor-not-allowed",
    // focus
    focusInput,
  ],
  variants: {
    hasError: {
      true: hasErrorInput,
    },
  },
});

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaStyles> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, hasError, ...props }: TextareaProps, forwardedRef) => {
    return (
      <textarea
        ref={forwardedRef}
        className={cx(textareaStyles({ hasError }), className)}
        tremor-id="tremor-raw"
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea, textareaStyles, type TextareaProps };
