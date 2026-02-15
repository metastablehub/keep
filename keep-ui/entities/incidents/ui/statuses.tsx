import { Status } from "@/entities/incidents/model";
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  PauseIcon,
} from "@heroicons/react/24/outline";
import { IoIosGitPullRequest, IoIosTrash } from "react-icons/io";
import React from "react";
import { capitalize } from "@/utils/helpers";

export const STATUS_COLORS = {
  [Status.Firing]: "red",
  [Status.Resolved]: "green",
  [Status.Acknowledged]: "gray",
  [Status.Merged]: "purple",
};

export const STATUS_ICONS = {
  [Status.Firing]: (
    <ExclamationCircleIcon
      title={capitalize(Status.Firing)}
      className="size-4 mr-2"
    />
  ),
  [Status.Resolved]: (
    <CheckCircleIcon
      title={capitalize(Status.Resolved)}
      className="size-4 mr-2"
    />
  ),
  [Status.Acknowledged]: (
    <PauseIcon
      title={capitalize(Status.Acknowledged)}
      className="size-4 mr-2"
    />
  ),
  [Status.Merged]: (
    <IoIosGitPullRequest
      title={capitalize(Status.Merged)}
      className="size-4 mr-2"
    />
  ),
  [Status.Deleted]: (
    <IoIosTrash
      title={capitalize(Status.Deleted)}
      className="size-4 mr-2"
    />
  ),
};

export function StatusIcon({
  status,
  className = "size-5",
  ...props
}: { status: Status } & React.SVGProps<SVGSVGElement>) {
  switch (status) {
    default:
    case Status.Firing:
      return <ExclamationCircleIcon className={className} {...props} />;
    case Status.Resolved:
      return <CheckCircleIcon className={className} {...props} />;
    case Status.Acknowledged:
      return <PauseIcon className={className} {...props} />;
    case Status.Merged:
      return <IoIosGitPullRequest className={className} {...props} />;
  }
}
