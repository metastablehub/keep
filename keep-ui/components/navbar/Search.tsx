"use client";

import { ElementRef, Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Combobox,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  Popover,
  Transition,
} from "@headlessui/react";
import {
  GitHubLogoIcon,
  FileTextIcon,
  TwitterLogoIcon,
} from "@radix-ui/react-icons";
import {
  GlobeAltIcon,
  UserGroupIcon,
  EnvelopeIcon,
  KeyIcon,
} from "@heroicons/react/24/outline";
import { VscDebugDisconnect } from "react-icons/vsc";
import { LuWorkflow } from "react-icons/lu";
import { AiOutlineAlert, AiOutlineGroup } from "react-icons/ai";
import { MdOutlineEngineering, MdOutlineSearchOff } from "react-icons/md";
import { useConfig } from "utils/hooks/useConfig";
import { Session } from "next-auth";
import { signIn } from "next-auth/react";
import KeepPng from "../../keep.png";

const NAVIGATION_OPTIONS = [
  {
    icon: VscDebugDisconnect,
    label: "Go to the providers page",
    shortcut: ["p"],
    navigate: "/providers",
  },
  {
    icon: AiOutlineAlert,
    label: "Go to alert console",
    shortcut: ["g"],
    navigate: "/alerts/feed",
  },
  {
    icon: AiOutlineGroup,
    label: "Go to alert quality",
    shortcut: ["q"],
    navigate: "/alerts/quality",
  },
  {
    icon: MdOutlineEngineering,
    label: "Go to alert groups",
    shortcut: ["g"],
    navigate: "/rules",
  },
  {
    icon: LuWorkflow,
    label: "Go to the workflows page",
    shortcut: ["wf"],
    navigate: "/workflows",
  },
  {
    icon: UserGroupIcon,
    label: "Go to users management",
    shortcut: ["u"],
    navigate: "/settings?selectedTab=users",
  },
  {
    icon: GlobeAltIcon,
    label: "Go to generic webhook",
    shortcut: ["w"],
    navigate: "/settings?selectedTab=webhook",
  },
  {
    icon: EnvelopeIcon,
    label: "Go to SMTP settings",
    shortcut: ["s"],
    navigate: "/settings?selectedTab=smtp",
  },
  {
    icon: KeyIcon,
    label: "Go to API key",
    shortcut: ["a"],
    navigate: "/settings?selectedTab=users&userSubTab=api-keys",
  },
];

interface SearchProps {
  session: Session | null;
}

export const Search = ({ session }: SearchProps) => {
  const [query, setQuery] = useState<string>("");
  const [, setSelectedOption] = useState<string | null>(null);
  const router = useRouter();
  const comboboxInputRef = useRef<ElementRef<"input">>(null);
  const { data: configData } = useConfig();
  const docsUrl = configData?.KEEP_DOCS_URL || "https://docs.keephq.dev";
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    console.log("Search component session:", session);
  }, [session]);

  const EXTERNAL_OPTIONS = [
    {
      icon: FileTextIcon,
      label: "Keep Docs",
      shortcut: ["⇧", "D"],
      navigate: docsUrl,
    },
    {
      icon: GitHubLogoIcon,
      label: "Keep Source code",
      shortcut: ["⇧", "C"],
      navigate: "https://github.com/keephq/keep",
    },
    {
      icon: TwitterLogoIcon,
      label: "Keep Twitter",
      shortcut: ["⇧", "T"],
      navigate: "https://twitter.com/keepalerting",
    },
  ];

  const OPTIONS = [...NAVIGATION_OPTIONS, ...EXTERNAL_OPTIONS];

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (comboboxInputRef.current) {
          comboboxInputRef.current.focus();
        }
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const onOptionSelection = (value: string | null) => {
    setSelectedOption(value);
    if (value && comboboxInputRef.current) {
      comboboxInputRef.current.blur();
      router.push(value);
    }
  };

  const onLeave = () => {
    setQuery("");

    if (comboboxInputRef.current) {
      comboboxInputRef.current.blur();
    }
  };

  const queriedOptions = query.length
    ? OPTIONS.filter((option) =>
        option.label
          .toLowerCase()
          .replace(/\s+/g, "")
          .includes(query.toLowerCase().replace(/\s+/g, ""))
      )
    : OPTIONS;

  // Tenant switcher function
  const switchTenant = async (tenantId: string) => {
    setIsLoading(true);
    try {
      let sessionAsJson = JSON.stringify(session);
      const result = await signIn("tenant-switch", {
        redirect: false,
        tenantId,
        sessionAsJson,
      });

      if (result?.error) {
        console.error("Error switching tenant:", result.error);
      } else {
        window.location.reload();
      }
    } catch (error) {
      console.error("Error switching tenant:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const NoQueriesFoundResult = () => {
    if (query.length && queriedOptions.length === 0) {
      return (
        <li className="flex flex-col items-center justify-center cursor-default select-none px-4 py-2 text-gray-700 h-72 divide-y divide-gray-200 dark:divide-gray-800">
          <MdOutlineSearchOff className="size-8 text-blue-500" />
          Nothing found.
        </li>
      );
    }

    return null;
  };

  const FilteredResults = () => {
    if (query.length && queriedOptions.length) {
      return (
        <>
          {queriedOptions.map((option) => {
            const IconComponent = option.icon;
            return (
              <ComboboxOption
                key={option.label}
                as={Fragment}
                value={option.navigate}
              >
                {({ active }) => (
                  <li
                    className={`flex items-center justify-start gap-x-3 cursor-default select-none p-2 py-2 rounded-md ${
                      active
                        ? "bg-blue-50 text-blue-600 dark:bg-blue-400/10 dark:text-blue-500"
                        : "text-gray-900 dark:text-gray-100"
                    }`}
                  >
                    <IconComponent
                      className={`size-5 shrink-0 ${
                        active ? "text-blue-600 dark:text-blue-500" : "text-gray-500 dark:text-gray-400"
                      }`}
                    />
                    <span className="text-left text-sm">{option.label}</span>
                  </li>
                )}
              </ComboboxOption>
            );
          })}
        </>
      );
    }

    return null;
  };

  const DefaultResults = () => {
    if (query.length) {
      return null;
    }

    return (
      <li className="flex flex-col py-2">
        <ul className="divide-y divide-gray-200 dark:divide-gray-800">
          <li className="pl-2 py-2">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-500">Navigate</p>
          </li>
          {NAVIGATION_OPTIONS.map((option) => {
            const IconComponent = option.icon;
            return (
              <ComboboxOption
                key={option.label}
                as={Fragment}
                value={option.navigate}
              >
                {({ active }) => (
                  <li
                    className={`flex items-center justify-start gap-x-3 cursor-default select-none p-2 py-2 ${
                      active
                        ? "bg-blue-50 text-blue-600 dark:bg-blue-400/10 dark:text-blue-500"
                        : "text-gray-900 dark:text-gray-100"
                    }`}
                  >
                    <IconComponent
                      className={`size-5 shrink-0 ${
                        active ? "text-blue-600 dark:text-blue-500" : "text-gray-500 dark:text-gray-400"
                      }`}
                    />
                    <span className="text-left text-sm">{option.label}</span>
                  </li>
                )}
              </ComboboxOption>
            );
          })}
        </ul>
        <ul className="divide-y divide-gray-200 dark:divide-gray-800">
          <li className="pl-2 py-2">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-500">External Sources</p>
          </li>
          {EXTERNAL_OPTIONS.map((option) => {
            const IconComponent = option.icon;
            return (
              <ComboboxOption
                key={option.label}
                as={Fragment}
                value={option.navigate}
              >
                {({ active }) => (
                  <li
                    className={`flex items-center justify-start gap-x-3 cursor-default select-none p-2 py-2 ${
                      active
                        ? "bg-blue-50 text-blue-600 dark:bg-blue-400/10 dark:text-blue-500"
                        : "text-gray-900 dark:text-gray-100"
                    }`}
                  >
                    <IconComponent
                      className={`size-5 shrink-0 ${
                        active ? "text-blue-600 dark:text-blue-500" : "text-gray-500 dark:text-gray-400"
                      }`}
                    />
                    <span className="text-left text-sm">{option.label}</span>
                  </li>
                )}
              </ComboboxOption>
            );
          })}
        </ul>
      </li>
    );
  };

  const isMac = () => {
    const platform = navigator.platform.toLowerCase();
    const userAgent = navigator.userAgent.toLowerCase();
    return (
      platform.includes("mac") ||
      (platform.includes("iphone") && !userAgent.includes("windows"))
    );
  };

  const [placeholderText, setPlaceholderText] = useState("Search");

  useEffect(function updatePlaceholderText() {
    if (!isMac()) {
      return;
    }
    setPlaceholderText("Search (or ⌘K)");
  }, []);

  // Check if tenant switching is available
  const hasTenantSwitcher =
    session &&
    session.user &&
    session.user.tenantIds &&
    session.user.tenantIds.length > 1;

  // Get current tenant logo URL
  const currentTenant = session?.user?.tenantIds?.find(
    (tenant) => tenant.tenant_id === session.tenantId
  );
  const tenantLogoUrl = currentTenant?.tenant_logo_url;
  const hasTenantLogo = Boolean(tenantLogoUrl);

  return (
    <div className="flex flex-col gap-y-3 px-3 pt-4 pb-3">
      {/* Header: Logo + Company Name */}
      <div className="flex items-center gap-x-2">
        {hasTenantSwitcher ? (
          <Popover className="relative">
            {({ open }) => (
              <>
                <Popover.Button
                  className="focus:outline-none flex items-center gap-x-2"
                  disabled={isLoading}
                >
                  <Image className="w-7" src={KeepPng} alt="Keep Logo" />
                  <span className="text-sm font-semibold text-gray-900 dark:text-gray-50">
                    Keep
                  </span>
                  {hasTenantLogo && (
                    <Image
                      src={tenantLogoUrl || ""}
                      alt={`${currentTenant?.tenant_name || "Tenant"} Logo`}
                      width={48}
                      height={48}
                      className="ml-2 object-cover"
                    />
                  )}
                </Popover.Button>

                <Popover.Panel className="absolute z-10 mt-2 w-48 rounded-md bg-white dark:bg-gray-900 shadow-lg ring-1 ring-black/5 dark:ring-gray-700 focus:outline-none">
                  <div className="py-1 divide-y divide-gray-100 dark:divide-gray-800">
                    <div className="px-3 py-2 text-xs font-medium text-gray-500">
                      Switch Tenant
                    </div>
                    {session.user.tenantIds?.map((tenant) => (
                      <button
                        key={tenant.tenant_id}
                        className={`block w-full text-left px-4 py-2 text-sm ${
                          tenant.tenant_id === session.tenantId
                            ? "bg-blue-50 text-blue-700 font-medium dark:bg-blue-400/10 dark:text-blue-400"
                            : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                        }`}
                        onClick={() => switchTenant(tenant.tenant_id)}
                        disabled={
                          tenant.tenant_id === session.tenantId || isLoading
                        }
                      >
                        {tenant.tenant_name}
                      </button>
                    ))}
                  </div>
                </Popover.Panel>
              </>
            )}
          </Popover>
        ) : (
          <Link href="/" className="flex items-center gap-x-2">
            <Image className="w-7" src={KeepPng} alt="Keep Logo" />
            <span className="text-sm font-semibold text-gray-900 dark:text-gray-50">
              Keep
            </span>
            {hasTenantLogo && (
              <Image
                src={tenantLogoUrl || ""}
                alt={`${currentTenant?.tenant_name || "Tenant"} Logo`}
                width={48}
                height={48}
                className="ml-2 object-cover"
              />
            )}
          </Link>
        )}
      </div>

      {/* Search Bar */}
      <div>
        <Combobox
          value={query}
          onChange={onOptionSelection}
          as="div"
          className="relative w-full"
          immediate
        >
          {({ open }) => (
            <>
              {open && (
                <div
                  className="fixed inset-0 bg-black/40 z-10"
                  aria-hidden="true"
                />
              )}

              <ComboboxInput
                className="z-20 relative flex items-center w-full outline-none rounded-md transition duration-100 border shadow-sm bg-white dark:bg-gray-950 hover:bg-gray-50 dark:hover:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500/40 text-sm py-1.5 pr-3 pl-3 placeholder:text-gray-400 dark:placeholder:text-gray-500"
                placeholder={placeholderText}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                ref={comboboxInputRef}
              />

              <Transition
                as={Fragment}
                beforeLeave={onLeave}
                leave="transition ease-in duration-100"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <ComboboxOptions
                  className="absolute mt-1 max-h-screen overflow-auto rounded-md bg-white dark:bg-gray-900 shadow-lg ring-1 ring-black/5 dark:ring-gray-700 focus:outline-none z-20 w-96 divide-y divide-gray-200 dark:divide-gray-800"
                  as="ul"
                >
                  <NoQueriesFoundResult />
                  <FilteredResults />
                  <DefaultResults />
                </ComboboxOptions>
              </Transition>
            </>
          )}
        </Combobox>
      </div>
    </div>
  );
};
