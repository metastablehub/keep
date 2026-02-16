import React, { AnchorHTMLAttributes, ReactNode, useState } from "react";
import Link, { LinkProps } from "next/link";
import { Badge } from "@/components/tremor-raw";
import { usePathname } from "next/navigation";
import { Trashcan } from "@/components/icons";
import clsx from "clsx";
import { ShortNumber } from "./ui";

type IconComponent = React.ComponentType<{ className?: string }>;

type LinkWithIconProps = {
  children: ReactNode;
  icon: IconComponent;
  count?: number;
  isBeta?: boolean;
  isDeletable?: boolean;
  onDelete?: () => void;
  className?: string;
  testId?: string;
  isExact?: boolean;
  iconClassName?: string;
  renderBeforeCount?: () => React.JSX.Element | undefined;
  onIconClick?: (e: React.MouseEvent) => void;
} & LinkProps &
  AnchorHTMLAttributes<HTMLAnchorElement>;

export const LinkWithIcon = ({
  icon,
  children,
  tabIndex = 0,
  count,
  isBeta = false,
  isDeletable = false,
  onDelete,
  className,
  testId,
  isExact = false,
  iconClassName,
  renderBeforeCount,
  onIconClick,
  ...restOfLinkProps
}: LinkWithIconProps) => {
  const pathname = usePathname();
  const [isHovered, setIsHovered] = useState(false);
  const isActive = isExact
    ? decodeURIComponent(pathname || "") === restOfLinkProps.href?.toString()
    : decodeURIComponent(pathname || "").startsWith(
        restOfLinkProps.href?.toString() || ""
      );

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (restOfLinkProps.onClick) {
      restOfLinkProps.onClick(e);
    }
  };

  const handleIconClick = (e: React.MouseEvent) => {
    if (onIconClick) {
      e.preventDefault();
      e.stopPropagation();
      onIconClick(e);
    }
  };

  return (
    <div
      className={clsx(
        // Base styles matching Insights template exactly
        "flex items-center justify-between rounded-md px-2 py-[0.6rem] text-sm font-medium transition",
        "hover:bg-gray-200/50 dark:hover:bg-gray-900",
        "outline outline-offset-2 outline-0 focus-visible:outline-2 outline-blue-500 dark:outline-blue-500",
        "group w-full min-w-0",
        // Active/inactive text color (no background change for active)
        isActive
          ? "text-blue-600 dark:text-blue-500"
          : "text-gray-700 dark:text-gray-300",
        className
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-testid={`${testId}-link-container`}
    >
      <Link
        tabIndex={tabIndex}
        {...restOfLinkProps}
        className="flex items-center gap-x-2.5 flex-1 min-w-0"
        onClick={onClick}
        data-testid={`${testId}-link`}
      >
        {(() => {
          const IconComponent = icon;
          return onIconClick ? (
            <button
              onClick={handleIconClick}
              className="flex items-center p-0 bg-transparent border-none cursor-pointer"
              type="button"
            >
              <IconComponent className={clsx("size-5 shrink-0", iconClassName)} />
            </button>
          ) : (
            <IconComponent className={clsx("size-5 shrink-0", iconClassName)} />
          );
        })()}
        <span className="truncate">{children}</span>
      </Link>
      <div className="flex items-center">
        {count !== undefined && count !== null && (
          <Badge
            size="xs"
            variant="neutral"
            data-testid={`${testId}-badge`}
            className="px-1.5 min-w-5 text-[11px]"
          >
            <div className="flex gap-1 items-center">
              {renderBeforeCount && renderBeforeCount() && (
                <span>{renderBeforeCount()}</span>
              )}
              <ShortNumber value={count}></ShortNumber>
            </div>
          </Badge>
        )}
        {isBeta && (
          <Badge variant="default" size="xs" className="ml-1 text-[11px]">
            Beta
          </Badge>
        )}
        {isDeletable && onDelete && (
          <button
            onClick={onDelete}
            className="flex items-center text-gray-400 hover:text-red-500 p-0"
          >
            <Trashcan className="text-gray-400 hover:text-red-500 group-hover:block hidden h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};
