// Tremor Raw ProgressBar [v0.0.1]

import React from "react";

import { cx } from "@/shared/lib/utils";

interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  showAnimation?: boolean;
  label?: string;
}

const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
  (
    { value = 0, max = 100, showAnimation = false, label, className, ...props },
    forwardedRef
  ) => {
    const safeValue = Math.min(max, Math.max(value, 0));
    const percentage = (safeValue / max) * 100;

    return (
      <div
        ref={forwardedRef}
        className={cx("flex w-full items-center", className)}
        tremor-id="tremor-raw"
        {...props}
      >
        <div
          className={cx(
            "relative flex h-2 w-full items-center rounded-full",
            "bg-gray-200 dark:bg-gray-800"
          )}
          role="progressbar"
          aria-label={label || "progress bar"}
          aria-valuenow={safeValue}
          aria-valuemin={0}
          aria-valuemax={max}
        >
          <div
            className={cx(
              "h-full flex-col rounded-full",
              "bg-blue-500 dark:bg-blue-500",
              showAnimation &&
                "transform-gpu transition-all duration-300 ease-in-out"
            )}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  }
);

ProgressBar.displayName = "ProgressBar";

export { ProgressBar, type ProgressBarProps };
