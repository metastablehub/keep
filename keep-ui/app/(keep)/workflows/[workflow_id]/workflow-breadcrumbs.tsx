"use client";

import { useParams } from "next/navigation";
import { Link } from "@/components/ui";
import { ArrowRightIcon } from "@heroicons/react/16/solid";

export function WorkflowBreadcrumbs({ workflowId }: { workflowId: string }) {
  const clientParams = useParams();

  return (
    <p className="text-gray-500 dark:text-gray-400 text-sm">
      <Link href="/workflows">All Workflows</Link>{" "}
      {clientParams.workflow_execution_id ? (
        <>
          <ArrowRightIcon className="size-5 inline" />{" "}
          <Link href={`/workflows/${workflowId}`}>Workflow Details</Link>
          <ArrowRightIcon className="size-5 inline" /> Workflow
          Execution Details
        </>
      ) : (
        <>
          <ArrowRightIcon className="size-5 inline" />{" "}
          <Link href={`/workflows/${workflowId}`}>Workflow Details</Link>
        </>
      )}
      {clientParams.revision && (
        <>
          <ArrowRightIcon className="size-5 inline" />{" "}
          <Link
            href={`/workflows/${workflowId}/versions/${clientParams.revision}`}
          >
            Workflow Revision {clientParams.revision}
          </Link>
        </>
      )}
    </p>
  );
}
