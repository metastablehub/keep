// Tremor Raw Label [v0.0.1]

import * as LabelPrimitives from "@radix-ui/react-label";
import React from "react";

import { cx } from "@/shared/lib/utils";

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitives.Root>
>(({ className, ...props }, forwardedRef) => (
  <LabelPrimitives.Root
    ref={forwardedRef}
    className={cx(
      // base
      "text-sm font-medium leading-none",
      // text color
      "text-gray-900 dark:text-gray-50",
      // disabled
      "peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
      className
    )}
    tremor-id="tremor-raw"
    {...props}
  />
));

Label.displayName = "Label";

export { Label };
