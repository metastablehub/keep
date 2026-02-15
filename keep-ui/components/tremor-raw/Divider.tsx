// Tremor Raw Divider [v0.0.1]

import React from "react";

import { cx } from "@/shared/lib/utils";

interface DividerProps extends React.ComponentPropsWithoutRef<"div"> {
  children?: React.ReactNode;
}

const Divider = React.forwardRef<HTMLDivElement, DividerProps>(
  ({ className, children, ...props }, forwardedRef) => (
    <div
      ref={forwardedRef}
      className={cx(
        // base
        "mx-auto my-6 flex w-full items-center justify-between gap-3 text-sm",
        // text color
        "text-gray-500 dark:text-gray-500",
        className
      )}
      tremor-id="tremor-raw"
      {...props}
    >
      {children ? (
        <>
          <div
            className={cx(
              "h-[1px] w-full",
              "bg-gray-200 dark:bg-gray-800"
            )}
          />
          <div className="whitespace-nowrap text-inherit">{children}</div>
          <div
            className={cx(
              "h-[1px] w-full",
              "bg-gray-200 dark:bg-gray-800"
            )}
          />
        </>
      ) : (
        <div
          className={cx(
            "h-[1px] w-full",
            "bg-gray-200 dark:bg-gray-800"
          )}
        />
      )}
    </div>
  )
);

Divider.displayName = "Divider";

export { Divider };
