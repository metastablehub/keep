// Tremor Raw Textarea [v0.0.1]

import React from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { cx, focusInput, hasErrorInput } from "@/shared/lib/utils";

const textareaStyles = tv({
  base: [
    // base
    "flex min-h-[4rem] w-full rounded-md border px-3 py-2 shadow-sm outline-none transition sm:text-sm",
    // border color
    "border-gray-300 dark:border-gray-800",
    // text color
    "text-gray-900 dark:text-gray-50",
    // placeholder color
    "placeholder-gray-400 dark:placeholder-gray-500",
    // background color
    "bg-white dark:bg-[#090E1A]",
    // disabled
    "disabled:border-gray-300 disabled:bg-gray-100 disabled:text-gray-400",
    "disabled:dark:border-gray-700 disabled:dark:bg-gray-800 disabled:dark:text-gray-500",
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
