"use client";

import { ReactNode, useEffect } from "react";
import { Popover } from "@headlessui/react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { usePathname } from "next/navigation";
import { useLocalStorage } from "utils/hooks/useLocalStorage";
import { useHotkeys } from "react-hotkeys-hook";
import { Session } from "next-auth";

type CloseMenuOnRouteChangeProps = {
  closeMenu: () => void;
};

const CloseMenuOnRouteChange = ({ closeMenu }: CloseMenuOnRouteChangeProps) => {
  const pathname = usePathname();

  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  return null;
};

type MenuButtonProps = {
  children: ReactNode;
  session: Session | null;
};

export const Menu = ({ children, session }: MenuButtonProps) => {
  const [isMenuMinimized, setisMenuMinimized] = useLocalStorage<boolean>(
    "menu-minimized",
    false
  );

  useHotkeys(
    "[",
    () => {
      const newState = !isMenuMinimized;
      setisMenuMinimized(newState);
    },
    [isMenuMinimized]
  );

  return (
    <Popover>
      {({ close: closeMenu }) => (
        <>
          {/* Mobile hamburger */}
          <div className="p-3 w-full block lg:hidden">
            <Popover.Button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/40">
              <AiOutlineMenu className="size-5 text-gray-600 dark:text-gray-400" />
            </Popover.Button>
          </div>

          {/* Desktop sidebar */}
          <aside
            className='relative bg-[#f9fafb] dark:bg-gray-950 col-span-1 border-r border-gray-200 dark:border-gray-800 h-full hidden lg:block [&[data-minimized="true"]>nav]:invisible ease transform-gpu transition-all duration-100 will-change-transform'
            data-minimized={isMenuMinimized}
          >
            <nav className="flex grow flex-col gap-y-4 overflow-y-auto whitespace-nowrap h-full">
              {children}
            </nav>
          </aside>

          {/* Mobile overlay menu */}
          <CloseMenuOnRouteChange closeMenu={closeMenu} />
          <Popover.Panel
            className="bg-[#f9fafb] dark:bg-gray-950 col-span-1 border-r border-gray-200 dark:border-gray-800 z-50 h-screen fixed inset-0 overflow-y-auto"
            as="nav"
          >
            <div className="p-3 fixed top-0 right-0 z-10">
              <Popover.Button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/40">
                <AiOutlineClose className="size-5 text-gray-600 dark:text-gray-400" />
              </Popover.Button>
            </div>

            <div className="mt-12">{children}</div>
          </Popover.Panel>
        </>
      )}
    </Popover>
  );
};
