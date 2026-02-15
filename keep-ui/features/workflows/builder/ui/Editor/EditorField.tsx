import { Textarea, TextInput } from "@/components/ui";
import React from "react";
import type { TextareaProps } from "@/components/ui/Textarea";
import type { TextInputProps } from "@/components/ui/TextInput";

export function EditorField({
  name,
  value,
  asTextarea,
  ...rest
}: TextInputProps & { asTextarea?: boolean }) {
  if (name === "code") {
    return (
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-500 capitalize mb-1.5">{name}</p>
        <Textarea
          id={name}
          placeholder={name}
          className="mb-2.5 min-h-[100px] text-xs font-mono"
          value={value || ""}
          {...(rest as TextareaProps)}
        />
      </div>
    );
  }
  if (asTextarea) {
    return (
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-500 capitalize mb-1.5">{name}</p>
        <Textarea
          id={name}
          placeholder={name}
          className="mb-2.5 min-h-[100px] text-xs"
          value={value || ""}
          {...(rest as TextareaProps)}
        />
      </div>
    );
  }
  return (
    <div>
      <p className="text-sm text-gray-500 dark:text-gray-500 capitalize mb-1.5">{name}</p>
      <TextInput
        id={name}
        placeholder={name}
        className="mb-2.5"
        value={value || ""}
        {...rest}
      />
    </div>
  );
}
