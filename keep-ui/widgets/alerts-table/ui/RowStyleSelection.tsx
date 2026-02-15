import React from "react";
import {
  RowStyle,
  useAlertRowStyle,
} from "@/entities/alerts/model/useAlertRowStyle";
interface RowStyleSelectionProps {
  onClose?: () => void;
}

export function RowStyleSelection({ onClose }: RowStyleSelectionProps) {
  const [rowStyle, setRowStyle] = useAlertRowStyle();

  const handleStyleChange = (style: RowStyle) => {
    setRowStyle(style);
    onClose?.();
  };

  return (
    <form className="flex flex-col h-full">
      <div className="flex-1 overflow-hidden flex flex-col">
        <span className="text-gray-400 text-sm mb-2">Set row density</span>
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => handleStyleChange("default")}
            className={`w-full text-left p-3 rounded ${
              rowStyle === "default"
                ? "bg-blue-50 dark:bg-blue-400/10 text-blue-700 dark:text-blue-400"
                : "hover:bg-gray-100"
            }`}
          >
            <p className="text-sm text-gray-500 dark:text-gray-500">Compact</p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Compact rows to show more data
            </p>
          </button>
          <button
            type="button"
            onClick={() => handleStyleChange("relaxed")}
            className={`w-full text-left p-3 rounded ${
              rowStyle === "relaxed"
                ? "bg-blue-50 dark:bg-blue-400/10 text-blue-700 dark:text-blue-400"
                : "hover:bg-gray-100"
            }`}
          >
            <p className="text-sm text-gray-500 dark:text-gray-500">Relaxed</p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Standard row height with comfortable spacing
            </p>
          </button>
        </div>
      </div>
    </form>
  );
}
