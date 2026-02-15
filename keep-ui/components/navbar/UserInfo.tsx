"use client";

import { Menu } from "@headlessui/react";
import { Session } from "next-auth";
import { useConfig } from "utils/hooks/useConfig";
import { AuthType } from "@/utils/authenticationType";
import Link from "next/link";
import { VscDebugDisconnect } from "react-icons/vsc";
import { useFloating } from "@floating-ui/react";
import { useSignOut } from "@/shared/lib/hooks/useSignOut";
import { FaSlack } from "react-icons/fa";
import { ThemeControl } from "@/shared/ui";
import { HiOutlineDocumentText } from "react-icons/hi2";
import { ChevronsUpDown } from "lucide-react";
import { getInitials } from "./UserAvatar";

type UserDropdownProps = {
  session: Session;
};

const UserDropdown = ({ session }: UserDropdownProps) => {
  const { data: configData } = useConfig();
  const signOut = useSignOut();
  const { refs, floatingStyles } = useFloating({
    placement: "right-end",
    strategy: "fixed",
  });

  if (!session || !session.user) {
    return null;
  }
  const { userRole, user } = session;
  const { name, image, email } = user;
  const displayName = name ?? email;

  const isNoAuth = configData?.AUTH_TYPE === AuthType.NOAUTH;
  const docsUrl = configData?.KEEP_DOCS_URL || "https://docs.keephq.dev";

  return (
    <Menu as="div" ref={refs.setReference} className="w-full">
      <Menu.Button className="group flex w-full items-center justify-between rounded-md px-1 py-2 text-sm font-medium text-gray-900 dark:text-gray-50 hover:bg-gray-200/50 data-[state=open]:bg-gray-200/50 dark:hover:bg-gray-800/50 dark:data-[state=open]:bg-gray-900 transition outline outline-offset-2 outline-0 focus-visible:outline-2 outline-blue-500 dark:outline-blue-500">
        <span className="flex items-center gap-3">
          {/* Bordered circle avatar matching Insights template */}
          <span
            className="size-8 flex shrink-0 items-center justify-center rounded-full border border-gray-300 bg-white text-xs text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
            aria-hidden="true"
          >
            {getInitials(displayName ?? "U")}
          </span>
          <span className="block truncate">{displayName}</span>
        </span>
        <ChevronsUpDown className="size-4 shrink-0 text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-400" aria-hidden="true" />
      </Menu.Button>

      <Menu.Items
        className="w-52 ml-1 origin-bottom-left divide-y divide-gray-100 dark:divide-gray-800 rounded-md bg-white dark:bg-gray-900 shadow-lg ring-1 ring-black/5 dark:ring-gray-700 focus:outline-none z-10"
        style={floatingStyles}
        ref={refs.setFloating}
        as="ul"
      >
        {/* Theme toggle */}
        <div className="px-2 py-2 flex items-center justify-between">
          <span className="text-xs text-gray-500 dark:text-gray-500">Theme</span>
          <ThemeControl className="text-sm size-8 flex items-center justify-center rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" />
        </div>

        {/* Links section */}
        <div className="px-1 py-1">
          <li>
            <Menu.Item
              as={Link}
              href="/providers"
              className="ui-active:bg-blue-50 ui-active:text-blue-600 dark:ui-active:bg-blue-400/10 dark:ui-active:text-blue-500 ui-not-active:text-gray-700 dark:ui-not-active:text-gray-300 group flex w-full items-center gap-x-2 rounded-md px-2 py-2 text-sm"
            >
              <VscDebugDisconnect className="size-4 text-gray-500 dark:text-gray-400" />
              Providers
            </Menu.Item>
          </li>
          <li>
            <Menu.Item
              as="a"
              href="https://slack.keephq.dev/"
              target="_blank"
              className="ui-active:bg-blue-50 ui-active:text-blue-600 dark:ui-active:bg-blue-400/10 dark:ui-active:text-blue-500 ui-not-active:text-gray-700 dark:ui-not-active:text-gray-300 group flex w-full items-center gap-x-2 rounded-md px-2 py-2 text-sm"
            >
              <FaSlack className="size-4 text-gray-500 dark:text-gray-400" />
              Slack Community
            </Menu.Item>
          </li>
          <li>
            <Menu.Item
              as="a"
              href={docsUrl}
              target="_blank"
              className="ui-active:bg-blue-50 ui-active:text-blue-600 dark:ui-active:bg-blue-400/10 dark:ui-active:text-blue-500 ui-not-active:text-gray-700 dark:ui-not-active:text-gray-300 group flex w-full items-center gap-x-2 rounded-md px-2 py-2 text-sm"
            >
              <HiOutlineDocumentText className="size-4 text-gray-500 dark:text-gray-400" />
              Documentation
            </Menu.Item>
          </li>
        </div>

        {/* Settings + Sign out */}
        <div className="px-1 py-1">
          {userRole !== "noc" && (
            <li>
              <Menu.Item
                as={Link}
                href="/settings"
                className="ui-active:bg-blue-50 ui-active:text-blue-600 dark:ui-active:bg-blue-400/10 dark:ui-active:text-blue-500 ui-not-active:text-gray-700 dark:ui-not-active:text-gray-300 group flex w-full items-center rounded-md px-2 py-2 text-sm"
              >
                Settings
              </Menu.Item>
            </li>
          )}
          {!isNoAuth && (
            <li>
              <Menu.Item
                as="button"
                className="ui-active:bg-blue-50 ui-active:text-blue-600 dark:ui-active:bg-blue-400/10 dark:ui-active:text-blue-500 ui-not-active:text-gray-700 dark:ui-not-active:text-gray-300 group flex w-full items-center rounded-md px-2 py-2 text-sm"
                onClick={signOut}
              >
                Sign out
              </Menu.Item>
            </li>
          )}
        </div>
      </Menu.Items>
    </Menu>
  );
};

type UserInfoProps = {
  session: Session | null;
};

export const UserInfo = ({ session }: UserInfoProps) => {
  return (
    <div className="mt-auto border-t border-gray-200 dark:border-gray-800 px-3 pt-3 pb-4">
      {session && <UserDropdown session={session} />}
    </div>
  );
};
