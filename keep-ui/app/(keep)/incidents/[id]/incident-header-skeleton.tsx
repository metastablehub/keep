"use client";

import { Link } from "@/components/ui";
import { ArrowRightIcon } from "@heroicons/react/16/solid";
import React from "react";

export function IncidentHeaderSkeleton() {
  return (
    <header className="flex flex-col gap-4">
      <p className="text-gray-500 dark:text-gray-400 text-sm">
        <Link href="/incidents">All Incidents</Link>{" "}
        <ArrowRightIcon className="size-4" /> Incident Details
      </p>
    </header>
  );
}
