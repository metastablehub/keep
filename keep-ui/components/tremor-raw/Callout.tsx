// Tremor Raw Callout [v0.0.1]

import React from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { cx } from "@/shared/lib/utils";

const calloutVariants = tv({
  base: "flex flex-col overflow-hidden rounded-md border p-4 text-sm",
  variants: {
    variant: {
      default: [
        "bg-blue-50 border-blue-200 text-blue-900",
        "dark:bg-blue-400/10 dark:border-blue-400/20 dark:text-blue-400",
      ],
      success: [
        "bg-emerald-50 border-emerald-200 text-emerald-900",
        "dark:bg-emerald-400/10 dark:border-emerald-400/20 dark:text-emerald-400",
      ],
      error: [
        "bg-rose-50 border-rose-200 text-rose-900",
        "dark:bg-rose-400/10 dark:border-rose-400/20 dark:text-rose-500",
      ],
      warning: [
        "bg-orange-50 border-orange-200 text-orange-900",
        "dark:bg-orange-400/10 dark:border-orange-400/20 dark:text-orange-500",
      ],
      neutral: [
        "bg-gray-50 border-gray-200 text-gray-900",
        "dark:bg-gray-400/10 dark:border-gray-400/20 dark:text-gray-300",
      ],
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

interface CalloutProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof calloutVariants> {
  title: string;
  icon?: React.ElementType;
}

const Callout = React.forwardRef<HTMLDivElement, CalloutProps>(
  (
    { className, variant, title, icon: Icon, children, ...props },
    forwardedRef
  ) => {
    return (
      <div
        ref={forwardedRef}
        className={cx(calloutVariants({ variant }), className)}
        tremor-id="tremor-raw"
        {...props}
      >
        <div className="flex items-center gap-2">
          {Icon && <Icon className="size-5 shrink-0" aria-hidden="true" />}
          <span className="font-semibold">{title}</span>
        </div>
        {children && <div className="mt-2 text-sm overflow-y-auto">{children}</div>}
      </div>
    );
  }
);

Callout.displayName = "Callout";

export { Callout, calloutVariants, type CalloutProps };
