"use client";
import { useEffect, useState, use } from "react";
import { KeepLoader } from "@/shared/ui";
import { WorkflowBuilderWidget } from "@/widgets/workflow-builder";
import { ArrowRightIcon } from "@heroicons/react/16/solid";
import { Link } from "@/components/ui";

export default function PageWithId(
  props: {
    params: Promise<{ workflowId: string }>;
  }
) {
  const params = use(props.params);
  const [workflowPreviewData, setWorkflowPreviewData] = useState<any>(null);
  const key = params?.workflowId;

  useEffect(() => {
    if (key) {
      const data = localStorage.getItem("preview_workflow");
      if (data) {
        setWorkflowPreviewData(JSON.parse(data));
      }
    } else {
      setWorkflowPreviewData({});
    }
  }, [key]);

  return (
    <div className="flex flex-col h-full gap-4">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        <Link href="/workflows">All Workflows</Link>{" "}
        <ArrowRightIcon className="inline size-5" /> Preview workflow template
      </p>
      <div className="flex-1 h-full">
        {!workflowPreviewData && (
          <KeepLoader loadingText="Loading workflow preview..." />
        )}
        {workflowPreviewData && workflowPreviewData.name === key && (
          <WorkflowBuilderWidget
            workflowRaw={workflowPreviewData.workflow_raw || ""}
            workflowId={undefined}
            standalone={true}
          />
        )}
        {workflowPreviewData && workflowPreviewData.name !== key && (
          <>
            <Link
              className="p-2 bg-orange-500 text-white hover:bg-orange-600 rounded"
              href="/workflows"
            >
              Go Back
            </Link>
            <div className="flex items-center justify-center min-h-screen">
              <div className="text-center text-red-500">
                Workflow not found!
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
