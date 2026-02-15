import React from "react";
import { cx } from "@/shared/lib/utils";

interface PageTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export function PageTitle({ children, className, ...props }: PageTitleProps) {
  return (
    <h2
      className={cx(
        "text-xl line-clamp-2 font-semibold text-gray-900 dark:text-gray-50",
        className
      )}
      {...props}
    >
      {children}
    </h2>
  );
}
