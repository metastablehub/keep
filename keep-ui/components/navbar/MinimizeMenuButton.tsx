"use client";

import { TbChevronCompactRight, TbChevronCompactLeft } from "react-icons/tb";
import { useLocalStorage } from "utils/hooks/useLocalStorage";

export const MinimizeMenuButton = () => {
  const [isMenuMinimized, setisMenuMinimized] = useLocalStorage<boolean>(
    "menu-minimized",
    false
  );

  return (
    <div className="hidden lg:flex items-center h-full jusity-center">
      <button
        className="flex items-center justify-center"
        onClick={() => setisMenuMinimized(!isMenuMinimized)}
      >
        {isMenuMinimized ? (
          <TbChevronCompactRight className="size-6 text-slate-600 p-0 opacity-50 hover:opacity-100" />
        ) : (
          <TbChevronCompactLeft className="size-6 text-slate-600 p-0 opacity-50 hover:opacity-100" />
        )}
      </button>
    </div>
  );
};
