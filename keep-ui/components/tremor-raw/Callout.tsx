// Tremor Raw Callout [v0.0.1]

import React from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { cx } from "@/shared/lib/utils";

const calloutVariants = tv({
  base: "flex flex-col overflow-hidden rounded-md border p-4 text-sm",
  variants: {
    variant: {
      default: [
        "bg-muted border-border text-foreground",
      ],
      success: [
        "bg-emerald-50 border-emerald-200 text-emerald-900",
        "dark:bg-emerald-400/10 dark:border-emerald-400/20 dark:text-emerald-400",
      ],
      error: [
        "bg-destructive/10 border-destructive/20 text-destructive",
      ],
      warning: [
        "bg-orange-50 border-orange-200 text-orange-900",
        "dark:bg-orange-400/10 dark:border-orange-400/20 dark:text-orange-500",
      ],
      neutral: [
        "bg-muted border-border text-muted-foreground",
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
