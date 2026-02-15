import { Card } from "@/components/tremor-raw";
import { RectangleStackIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";

export function EmptyStateCard({
  title,
  icon,
  description,
  className,
  children,
  noCard,
}: {
  icon?: React.ElementType;
  title: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
  noCard?: boolean;
}) {
  const Icon = icon || RectangleStackIcon;
  const Wrapper = noCard ? "div" : Card;
  return (
    <Wrapper
      className={clsx(
        "sm:mx-auto w-full min-h-[400px] text-center flex flex-col items-center justify-center gap-4",
        className
      )}
    >
      <div className="flex flex-col items-center justify-center max-w-md">
        <Icon
          className="mx-auto size-8 text-gray-900/80 dark:text-gray-50/80"
          aria-hidden={true}
        />
        <p className="mt-2 text-xl font-semibold text-gray-900 dark:text-gray-50">
          {title}
        </p>
        {description && (
          <p className="text-md text-gray-700 dark:text-gray-300">
            {description}
          </p>
        )}
      </div>
      {children}
    </Wrapper>
  );
}
