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
            <Popover.Button className="p-1.5 hover:bg-accent rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-ring/40">
              <AiOutlineMenu className="size-5 text-muted-foreground" />
            </Popover.Button>
          </div>

          {/* Desktop sidebar */}
          <aside
            className='relative bg-sidebar col-span-1 border-r border-border h-full hidden lg:block [&[data-minimized="true"]>nav]:invisible ease transform-gpu transition-all duration-100 will-change-transform'
            data-minimized={isMenuMinimized}
          >
            <nav className="flex grow flex-col gap-y-4 overflow-y-auto overflow-x-hidden h-full">
              {children}
            </nav>
          </aside>

          {/* Mobile overlay menu */}
          <CloseMenuOnRouteChange closeMenu={closeMenu} />
          <Popover.Panel
            className="bg-sidebar col-span-1 border-r border-border z-50 h-screen fixed inset-0 overflow-y-auto"
            as="nav"
          >
            <div className="p-3 fixed top-0 right-0 z-10">
              <Popover.Button className="p-1.5 hover:bg-accent rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-ring/40">
                <AiOutlineClose className="size-5 text-muted-foreground" />
              </Popover.Button>
            </div>

            <div className="mt-12">{children}</div>
          </Popover.Panel>
        </>
      )}
    </Popover>
  );
};
