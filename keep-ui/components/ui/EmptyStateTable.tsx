import React from "react";
import { Button, Card } from "@/components/tremor-raw";
import { CircleStackIcon } from "@heroicons/react/24/outline";

interface EmptyStateTableProps {
  message: string;
  documentationURL: string;
  children: React.ReactNode;
  icon?: React.ElementType;
}

export function EmptyStateTable({
  message,
  documentationURL,
  children,
  icon: Icon = CircleStackIcon,
}: EmptyStateTableProps) {
  return (
    <div className="flex flex-col relative">
      <Card className="p-0 w-full overflow-auto">{children}</Card>

      <div className="absolute inset-0 bg-white bg-opacity-50 dark:bg-gray-800 dark:bg-opacity-50 flex items-center justify-center">
        <Card className="w-full max-w-md bg-white bg-opacity-70 dark:bg-gray-800 dark:bg-opacity-70">
          <div className="text-center">
            <Icon
              className="mx-auto h-7 w-7 text-gray-500 dark:text-gray-500"
              aria-hidden={true}
            />
            <p className="mt-4 text-sm font-medium text-gray-900 dark:text-gray-50">
              {message}
            </p>
            <Button
              className="mt-4 !bg-orange-500 hover:!bg-orange-600"
              variant="primary"
              onClick={() => window.open(documentationURL, "_blank")}
            >
              View Documentation
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
