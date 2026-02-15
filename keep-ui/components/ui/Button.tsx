import React from "react";
import {
  Button as TremorRawButton,
  type ButtonProps as TremorRawButtonProps,
} from "@/components/tremor-raw";
import { cx } from "@/shared/lib/utils";

// Map legacy Tremor variant names to new Tremor Raw variants
type LegacyVariant = "primary" | "secondary" | "light" | "ghost" | "destructive";
type LegacySize = "xs" | "sm" | "md" | "lg" | "xl";

interface ButtonProps extends Omit<React.ComponentPropsWithoutRef<"button">, "color"> {
  variant?: LegacyVariant;
  size?: LegacySize;
  icon?: React.ElementType;
  loading?: boolean;
  loadingText?: string;
  disabled?: boolean;
  color?: string; // Accept but ignore legacy color prop
  tooltip?: string;
  className?: string;
  children?: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  icon,
  loading,
  loadingText,
  color,
  tooltip,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <TremorRawButton
      variant={variant}
      size={size}
      icon={icon}
      isLoading={loading}
      loadingText={loadingText}
      className={cx(className)}
      title={tooltip}
      {...props}
    >
      {children}
    </TremorRawButton>
  );
}

export type { ButtonProps };
