"use client";

import { TbChevronCompactRight, TbChevronCompactLeft } from "react-icons/tb";
import { useLocalStorage } from "utils/hooks/useLocalStorage";

export const MinimizeMenuButton = () => {
  const [isMenuMinimized, setisMenuMinimized] = useLocalStorage<boolean>(
    "menu-minimized",
    false
  );

  return (
    <div className="hidden lg:flex items-center h-full justify-center">
      <button
        className="flex items-center justify-center rounded-md hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
        onClick={() => setisMenuMinimized(!isMenuMinimized)}
        title={isMenuMinimized ? "Expand sidebar" : "Collapse sidebar"}
      >
        {isMenuMinimized ? (
          <TbChevronCompactRight className="size-6 text-gray-400 p-0 opacity-60 hover:opacity-100 transition-opacity" />
        ) : (
          <TbChevronCompactLeft className="size-6 text-gray-400 p-0 opacity-60 hover:opacity-100 transition-opacity" />
        )}
      </button>
    </div>
  );
};
