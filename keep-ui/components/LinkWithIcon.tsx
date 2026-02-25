import React, { AnchorHTMLAttributes, ReactNode } from "react";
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
  const isActive = isExact
    ? decodeURIComponent(pathname || "") === restOfLinkProps.href?.toString()
    : decodeURIComponent(pathname || "").startsWith(
        restOfLinkProps.href?.toString() || ""
      );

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
    <Link
      tabIndex={tabIndex}
      {...restOfLinkProps}
      className={clsx(
        "flex items-center justify-between gap-x-2.5 rounded-md px-2 py-[0.6rem] text-sm font-medium transition",
        "hover:bg-accent hover:text-accent-foreground",
        "outline outline-offset-2 outline-0 focus-visible:outline-2 outline-ring",
        "group w-full min-w-0",
        isActive
          ? "bg-accent text-accent-foreground"
          : "text-muted-foreground",
        className
      )}
      onClick={onClick}
      data-testid={`${testId}-link`}
    >
      {(() => {
        const IconComponent = icon;
        return onIconClick ? (
          <span
            role="button"
            onClick={handleIconClick}
            className="flex items-center p-0 cursor-pointer"
          >
            <IconComponent className={clsx("size-5 shrink-0", iconClassName)} />
          </span>
        ) : (
          <IconComponent className={clsx("size-5 shrink-0", iconClassName)} />
        );
      })()}
      <span className="truncate flex-1 min-w-0">{children}</span>
      <span className="flex items-center">
        {count !== undefined && count !== null && (
          <Badge
            size="xs"
            variant="neutral"
            data-testid={`${testId}-badge`}
            className="px-1.5 min-w-5 text-[11px]"
          >
            <span className="flex gap-1 items-center">
              {renderBeforeCount && renderBeforeCount() && (
                <span>{renderBeforeCount()}</span>
              )}
              <ShortNumber value={count}></ShortNumber>
            </span>
          </Badge>
        )}
        {isBeta && (
          <Badge variant="default" size="xs" className="ml-1 text-[11px]">
            Beta
          </Badge>
        )}
        {isDeletable && onDelete && (
          <span
            role="button"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onDelete(); }}
            className="flex items-center text-muted-foreground hover:text-destructive p-0"
          >
            <Trashcan className="text-muted-foreground hover:text-destructive group-hover:block hidden h-4 w-4" />
          </span>
        )}
      </span>
    </Link>
  );
};
