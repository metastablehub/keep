// Tremor Raw Button [v0.1.1]

import { Slot } from "@radix-ui/react-slot";
import { RiLoader2Fill } from "@remixicon/react";
import React from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { cx, focusRing } from "@/shared/lib/utils";

const buttonVariants = tv({
  base: [
    // base
    "relative inline-flex items-center justify-center whitespace-nowrap rounded-md border px-3 py-2 text-center font-medium transition-colors duration-100 ease-in-out text-base sm:text-sm",
    // disabled
    "disabled:pointer-events-none disabled:opacity-50",
    // focus
    focusRing,
  ],
  variants: {
    variant: {
      primary: [
        "border-transparent",
        "bg-primary text-primary-foreground",
        "hover:bg-primary/90",
        "shadow-sm",
      ],
      secondary: [
        "border-input",
        "bg-background text-secondary-foreground",
        "hover:bg-accent hover:text-accent-foreground",
        "shadow-sm",
      ],
      light: [
        "border-transparent",
        "bg-muted text-foreground",
        "hover:bg-muted/80",
      ],
      ghost: [
        "border-transparent",
        "bg-transparent text-foreground",
        "hover:bg-accent hover:text-accent-foreground",
      ],
      destructive: [
        "border-transparent",
        "bg-destructive text-destructive-foreground",
        "hover:bg-destructive/90",
        "shadow-sm",
      ],
    },
    size: {
      xs: "px-2 py-1 text-xs",
      sm: "px-2.5 py-1.5 text-sm",
      md: "px-3 py-2 text-sm",
      lg: "px-3.5 py-2.5 text-base",
      xl: "px-4 py-3 text-base",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

interface ButtonProps
  extends React.ComponentPropsWithoutRef<"button">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
  loadingText?: string;
  icon?: React.ElementType;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      asChild,
      isLoading = false,
      loadingText,
      className,
      disabled,
      variant,
      size,
      icon: Icon,
      children,
      ...props
    }: ButtonProps,
    forwardedRef
  ) => {
    const Component = asChild ? Slot : "button";
    return (
      <Component
        ref={forwardedRef}
        className={cx(buttonVariants({ variant, size }), className)}
        disabled={disabled || isLoading}
        tremor-id="tremor-raw"
        {...props}
      >
        {isLoading ? (
          <span className="pointer-events-none flex shrink-0 items-center justify-center gap-1.5">
            <RiLoader2Fill
              className="size-4 shrink-0 animate-spin"
              aria-hidden="true"
            />
            <span className="sr-only">
              {loadingText ? loadingText : "Loading"}
            </span>
            <span>{loadingText ? loadingText : children}</span>
          </span>
        ) : (
          <span className="flex shrink-0 items-center justify-center gap-1.5">
            {Icon && (
              <Icon className="size-4 shrink-0" aria-hidden="true" />
            )}
            {children}
          </span>
        )}
      </Component>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants, type ButtonProps };
