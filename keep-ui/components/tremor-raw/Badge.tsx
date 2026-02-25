// Tremor Raw Badge [v0.0.0]

import React from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { cx } from "@/shared/lib/utils";

const badgeVariants = tv({
  base: cx(
    "inline-flex items-center gap-x-1 whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset"
  ),
  variants: {
    variant: {
      default: [
        "bg-primary text-primary-foreground ring-transparent",
      ],
      neutral: [
        "bg-secondary text-secondary-foreground ring-border",
      ],
      success: [
        "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
        "dark:bg-emerald-400/10 dark:text-emerald-400 dark:ring-emerald-400/20",
      ],
      error: [
        "bg-destructive/10 text-destructive ring-destructive/20",
      ],
      warning: [
        "bg-orange-50 text-orange-700 ring-orange-600/20",
        "dark:bg-orange-400/10 dark:text-orange-500 dark:ring-orange-400/20",
      ],
      outline: [
        "bg-transparent text-foreground ring-border",
      ],
    },
    size: {
      xs: "px-1.5 py-0.5 text-[10px]",
      sm: "px-2 py-0.5 text-xs",
      md: "px-2 py-1 text-xs",
      lg: "px-2.5 py-1 text-sm",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});

interface BadgeProps
  extends React.ComponentPropsWithoutRef<"span">,
    VariantProps<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, ...props }: BadgeProps, forwardedRef) => {
    return (
      <span
        ref={forwardedRef}
        className={cx(badgeVariants({ variant, size }), className)}
        tremor-id="tremor-raw"
        {...props}
      />
    );
  }
);

Badge.displayName = "Badge";

export { Badge, badgeVariants, type BadgeProps };
