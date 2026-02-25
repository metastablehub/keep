"use client";

import { Menu } from "@headlessui/react";
import { Session } from "next-auth";
import { useConfig } from "utils/hooks/useConfig";
import { AuthType } from "@/utils/authenticationType";
import Link from "next/link";
import { VscDebugDisconnect } from "react-icons/vsc";
import { useFloating, FloatingPortal } from "@floating-ui/react";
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
      <Menu.Button className="group flex w-full items-center justify-between rounded-md px-1 py-2 text-sm font-medium text-foreground hover:bg-accent data-[state=open]:bg-accent transition outline outline-offset-2 outline-0 focus-visible:outline-2 outline-ring">
        <span className="flex items-center gap-3">
          {/* Bordered circle avatar matching Insights template */}
          <span
            className="size-8 flex shrink-0 items-center justify-center rounded-full border border-border bg-background text-xs text-foreground"
            aria-hidden="true"
          >
            {getInitials(displayName ?? "U")}
          </span>
          <span className="block truncate">{displayName}</span>
        </span>
        <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden="true" />
      </Menu.Button>

      <FloatingPortal>
      <Menu.Items
        className="w-52 ml-1 origin-bottom-left divide-y divide-border rounded-md bg-popover text-popover-foreground shadow-lg ring-1 ring-border focus:outline-none z-[9999]"
        style={floatingStyles}
        ref={refs.setFloating}
        as="ul"
      >
        {/* Theme toggle */}
        <div className="px-2 py-2 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Theme</span>
          <ThemeControl />
        </div>

        {/* Links section */}
        <div className="px-1 py-1">
          <li>
            <Menu.Item
              as={Link}
              href="/providers"
              className="ui-active:bg-accent ui-active:text-accent-foreground ui-not-active:text-foreground group flex w-full items-center gap-x-2 rounded-md px-2 py-2 text-sm"
            >
              <VscDebugDisconnect className="size-4 text-muted-foreground" />
              Providers
            </Menu.Item>
          </li>
          <li>
            <Menu.Item
              as="a"
              href="https://slack.keephq.dev/"
              target="_blank"
              className="ui-active:bg-accent ui-active:text-accent-foreground ui-not-active:text-foreground group flex w-full items-center gap-x-2 rounded-md px-2 py-2 text-sm"
            >
              <FaSlack className="size-4 text-muted-foreground" />
              Slack Community
            </Menu.Item>
          </li>
          <li>
            <Menu.Item
              as="a"
              href={docsUrl}
              target="_blank"
              className="ui-active:bg-accent ui-active:text-accent-foreground ui-not-active:text-foreground group flex w-full items-center gap-x-2 rounded-md px-2 py-2 text-sm"
            >
              <HiOutlineDocumentText className="size-4 text-muted-foreground" />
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
                className="ui-active:bg-accent ui-active:text-accent-foreground ui-not-active:text-foreground group flex w-full items-center rounded-md px-2 py-2 text-sm"
              >
                Settings
              </Menu.Item>
            </li>
          )}
          {!isNoAuth && (
            <li>
              <Menu.Item
                as="button"
                className="ui-active:bg-accent ui-active:text-accent-foreground ui-not-active:text-foreground group flex w-full items-center rounded-md px-2 py-2 text-sm"
                onClick={signOut}
              >
                Sign out
              </Menu.Item>
            </li>
          )}
        </div>
      </Menu.Items>
      </FloatingPortal>
    </Menu>
  );
};

type UserInfoProps = {
  session: Session | null;
};

export const UserInfo = ({ session }: UserInfoProps) => {
  return (
    <div className="mt-auto border-t border-border px-3 pt-3 pb-4">
      {session && <UserDropdown session={session} />}
    </div>
  );
};
