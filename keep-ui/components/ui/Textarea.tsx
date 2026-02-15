import React from "react";
import {
  Textarea as TremorRawTextarea,
  type TextareaProps as TremorRawTextareaProps,
} from "@/components/tremor-raw";
import { cx } from "@/shared/lib/utils";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
  errorMessage?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ error, errorMessage, className, ...props }, ref) => {
    return (
      <div className="w-full">
        <TremorRawTextarea
          ref={ref}
          hasError={error}
          className={cx(
            "placeholder:text-gray-400 dark:placeholder:text-gray-500",
            className
          )}
          {...props}
        />
        {error && errorMessage && (
          <p className="mt-1 text-sm text-red-500">{errorMessage}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };
export type { TextareaProps };
