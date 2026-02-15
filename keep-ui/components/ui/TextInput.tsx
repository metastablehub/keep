import React from "react";
import {
  Input as TremorRawInput,
  type InputProps as TremorRawInputProps,
} from "@/components/tremor-raw";
import { cx } from "@/shared/lib/utils";

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  errorMessage?: string;
  icon?: React.ElementType;
}

const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
  ({ error, errorMessage, icon: Icon, className, ...props }, ref) => {
    return (
      <div className="w-full">
        <TremorRawInput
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

TextInput.displayName = "TextInput";

export { TextInput };
export type { TextInputProps };
