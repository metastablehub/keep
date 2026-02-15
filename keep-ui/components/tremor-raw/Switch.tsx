// Tremor Raw Switch [v0.0.1]

import * as SwitchPrimitives from "@radix-ui/react-switch";
import React from "react";

import { cx, focusRing } from "@/shared/lib/utils";

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, forwardedRef) => (
  <SwitchPrimitives.Root
    ref={forwardedRef}
    className={cx(
      // base
      "group relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors",
      // enabled
      "data-[state=checked]:bg-blue-500",
      "data-[state=unchecked]:bg-gray-200 data-[state=unchecked]:dark:bg-gray-800",
      // disabled
      "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
      focusRing,
      className
    )}
    tremor-id="tremor-raw"
    {...props}
  >
    <SwitchPrimitives.Thumb
      className={cx(
        // base
        "pointer-events-none block size-4 rounded-full bg-white shadow-lg ring-0 transition-transform",
        // checked
        "data-[state=checked]:translate-x-4",
        "data-[state=unchecked]:translate-x-0"
      )}
    />
  </SwitchPrimitives.Root>
));

Switch.displayName = "Switch";

export { Switch };
