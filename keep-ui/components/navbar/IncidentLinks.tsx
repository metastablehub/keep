"use client";

import { LinkWithIcon } from "components/LinkWithIcon";
import { Session } from "next-auth";
import { Disclosure } from "@headlessui/react";
import { IoChevronUp } from "react-icons/io5";
import { useIncidents, usePollIncidents } from "utils/hooks/useIncidents";
import { MdFlashOn } from "react-icons/md";
import clsx from "clsx";
import {
  DEFAULT_INCIDENTS_PAGE_SIZE,
  DEFAULT_INCIDENTS_CEL,
  DEFAULT_INCIDENTS_SORTING,
} from "@/entities/incidents/model/models";

type IncidentsLinksProps = { session: Session | null };

export const IncidentsLinks = ({ session }: IncidentsLinksProps) => {
  const isNOCRole = session?.userRole === "noc";
  const { data: incidents, mutate } = useIncidents(
    {
      candidate: false,
      predicted: null,
      limit: 0,
      offset: 0,
      sorting: DEFAULT_INCIDENTS_SORTING,
      cel: DEFAULT_INCIDENTS_CEL,
    },
    {}
  );
  usePollIncidents(mutate);

  if (isNOCRole) {
    return null;
  }

  return (
    <Disclosure as="div" className="space-y-1" defaultOpen>
      <Disclosure.Button className="w-full flex justify-between items-center px-3">
        {({ open }) => (
          <>
            <span className="text-xs font-medium leading-6 text-gray-500 dark:text-gray-500">
              Incidents
            </span>
            <IoChevronUp
              className={clsx(
                "size-3.5 text-gray-400 transition-transform",
                { "rotate-180": open }
              )}
            />
          </>
        )}
      </Disclosure.Button>

      <Disclosure.Panel as="ul" className="space-y-0.5 px-1">
        <li>
          <LinkWithIcon
            href="/incidents"
            icon={MdFlashOn}
            count={incidents?.count}
            testId="incidents"
          >
            Incidents
          </LinkWithIcon>
        </li>
      </Disclosure.Panel>
    </Disclosure>
  );
};
