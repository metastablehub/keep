"use client";

import {
  ComputerDesktopIcon,
  MoonIcon,
  SunIcon,
} from "@heroicons/react/20/solid";
import { useTheme } from "next-themes";
import { DropdownMenu } from "@/shared/ui";
import { cx } from "@/shared/lib/utils";

const THEMES = {
  light: { id: "light", icon: SunIcon, title: "Light" },
  dark: { id: "dark", icon: MoonIcon, title: "Dark" },
  system: { id: "system", icon: ComputerDesktopIcon, title: "System" },
};

export function ThemeControl({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();

  const value = theme || "system";

  return (
    <DropdownMenu.Menu
      icon={() => (
        <>
          <SunIcon className="w-4 h-4 dark:hidden" />
          <MoonIcon className="hidden w-4 h-4 dark:block" />
        </>
      )}
      label=""
      className={cx(value !== "system" && "text-blue-500", className)}
    >
      {Object.values(THEMES).map(({ id, icon: Icon, title }) => (
        <DropdownMenu.Item
          key={id}
          icon={Icon}
          label={title}
          onClick={() => setTheme(id)}
          className={cx(id === value && "text-blue-500")}
        />
      ))}
    </DropdownMenu.Menu>
  );
}
