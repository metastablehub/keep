import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/tremor-raw";
import { Badge } from "@/components/tremor-raw";
import { Button } from "@/components/tremor-raw";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { cx } from "@/shared/lib/utils";

interface ModalProps {
  children: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
  beforeTitle?: string;
  title?: string;
  className?: string;
  beta?: boolean;
  description?: string;
  "data-testid"?: string;
}

export default function Modal({
  children,
  isOpen,
  onClose,
  title,
  beforeTitle,
  className = "",
  beta = false,
  description,
  "data-testid": dataTestId,
}: ModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className={cx("flex flex-col rounded-lg", className)}
        data-testid={dataTestId}
      >
        {title && (
          <DialogHeader className="mb-4">
            {beforeTitle && (
              <p className="text-sm text-gray-500 dark:text-gray-500">{beforeTitle}</p>
            )}
            <div className="flex flex-row items-center justify-between gap-2">
              <DialogTitle className="text-xl font-semibold line-clamp-2">
                {title}
                {beta && (
                  <Badge variant="warning" className="ml-2">
                    Beta
                  </Badge>
                )}
              </DialogTitle>
              <Button
                variant="ghost"
                size="xl"
                className="aspect-square p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                onClick={(e) => {
                  e.preventDefault();
                  onClose();
                }}
              >
                <XMarkIcon className="h-5 w-5" />
              </Button>
            </div>
            {description && (
              <DialogDescription>{description}</DialogDescription>
            )}
          </DialogHeader>
        )}
        <div className="flex flex-col flex-1 min-h-0">{children}</div>
      </DialogContent>
    </Dialog>
  );
}
