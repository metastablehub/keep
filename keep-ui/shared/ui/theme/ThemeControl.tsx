"use client";

import {
  ComputerDesktopIcon,
  MoonIcon,
  SunIcon,
} from "@heroicons/react/20/solid";
import { useTheme } from "next-themes";
import { cx } from "@/shared/lib/utils";
import { useEffect, useState } from "react";

const THEMES = [
  { id: "light", icon: SunIcon, title: "Light" },
  { id: "dark", icon: MoonIcon, title: "Dark" },
  { id: "system", icon: ComputerDesktopIcon, title: "System" },
] as const;

export function ThemeControl({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const value = theme || "system";

  return (
    <div className={cx("flex items-center gap-0.5", className)}>
      {THEMES.map(({ id, icon: Icon, title }) => (
        <button
          key={id}
          type="button"
          title={title}
          onClick={(e) => {
            e.stopPropagation();
            setTheme(id);
          }}
          className={cx(
            "rounded-md p-1.5 transition-colors",
            mounted && id === value
              ? "bg-gray-200 text-blue-600 dark:bg-gray-700 dark:text-blue-400"
              : "text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-300"
          )}
        >
          <Icon className="size-4" aria-hidden="true" />
          <span className="sr-only">{title}</span>
        </button>
      ))}
    </div>
  );
}
