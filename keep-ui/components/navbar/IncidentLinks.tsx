"use client";

import { LinkWithIcon } from "components/LinkWithIcon";
import { Session } from "next-auth";
import { useIncidents, usePollIncidents } from "utils/hooks/useIncidents";
import { MdFlashOn } from "react-icons/md";
import {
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
    <div>
      <span className="block h-6 text-xs font-medium leading-6 text-gray-500 dark:text-gray-500">
        Incidents
      </span>
      <ul role="list" className="mt-1 space-y-2">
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
      </ul>
    </div>
  );
};
