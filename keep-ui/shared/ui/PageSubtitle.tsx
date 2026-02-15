import React from "react";
import { cx } from "@/shared/lib/utils";

interface PageSubtitleProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode;
}

export function PageSubtitle({ children, className, ...props }: PageSubtitleProps) {
  return (
    <p
      className={cx(
        "text-gray-500 dark:text-gray-400",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}
