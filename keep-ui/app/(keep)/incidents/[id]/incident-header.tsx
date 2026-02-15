"use client";

import {
  useIncidentActions,
  type IncidentDto,
} from "@/entities/incidents/model";
import { Badge } from "@/components/tremor-raw";
import { Button } from "@/components/ui";
import { Link } from "@/components/ui";
import { ArrowRightIcon } from "@heroicons/react/16/solid";
import { MdBlock, MdDone, MdModeEdit, MdPlayArrow } from "react-icons/md";
import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ManualRunWorkflowModal } from "@/features/workflows/manual-run-workflow";
import { CreateOrUpdateIncidentForm } from "features/incidents/create-or-update-incident";
import Modal from "@/components/ui/Modal";
import { getIncidentName } from "@/entities/incidents/lib/utils";
import { useIncident } from "@/utils/hooks/useIncidents";
import { IncidentOverview } from "./incident-overview";
import { CopilotKit } from "@copilotkit/react-core";
import { TbInfoCircle, TbTopologyStar3 } from "react-icons/tb";
import { useConfig } from "@/utils/hooks/useConfig";
import { TicketingIncidentOptions } from "./ticketing-incident-options";

export function IncidentHeader({
  incident: initialIncidentData,
}: {
  incident: IncidentDto;
}) {
  const { data: fetchedIncident } = useIncident(initialIncidentData.id, {
    fallbackData: initialIncidentData,
    revalidateOnMount: false,
  });
  const { deleteIncident, confirmPredictedIncident } = useIncidentActions();
  const incident = fetchedIncident || initialIncidentData;
  const { data: config } = useConfig();

  const router = useRouter();
  const pathname = usePathname();

  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);

  const [runWorkflowModalIncident, setRunWorkflowModalIncident] =
    useState<IncidentDto | null>();

  const handleCloseForm = () => {
    setIsFormOpen(false);
  };

  const handleFinishEdit = () => {
    setIsFormOpen(false);
  };
  const handleRunWorkflow = () => {
    setRunWorkflowModalIncident(incident);
  };

  const handleStartEdit = () => {
    setIsFormOpen(true);
  };

  const pathNameCapitalized = pathname
    .split("/")
    .pop()
    ?.replace(/^[a-z]/, (match) => match.toUpperCase());

  return (
    <CopilotKit runtimeUrl="/api/copilotkit">
      <header className="flex flex-col mb-1">
        <div className="flex flex-row justify-between items-end mb-2.5">
          <div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              <Link href="/incidents">All Incidents</Link>{" "}
              <ArrowRightIcon className="size-4" />{" "}
              {incident.is_candidate ? "" : "Possible "}
              {getIncidentName(incident)}
              {pathNameCapitalized && (
                <>
                  <ArrowRightIcon className="size-4" />
                  {pathNameCapitalized}
                </>
              )}
            </p>
          </div>

          {!incident.is_candidate && (
            <div className="flex">
              {config?.KEEP_TICKETING_ENABLED && (
                <TicketingIncidentOptions
                  incident={incident}
                />
              )}
              <Button
                size="xs"
                variant="secondary"
                className="!py-0.5 mr-2"
                icon={MdPlayArrow}
                onClick={(e: React.MouseEvent) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleRunWorkflow();
                }}
              >
                Run Workflow
              </Button>
              <Button
                size="xs"
                variant="secondary"
                className="!py-0.5"
                icon={MdModeEdit}
                onClick={(e: React.MouseEvent) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleStartEdit();
                }}
              >
                Edit Incident
              </Button>
            </div>
          )}
        </div>
        <div className="flex justify-start items-center text-sm gap-2">
          <div className="prose-2xl flex-grow flex gap-1">
            {incident.incident_type == "topology" && (
              <Badge
                variant="default"
                size="xs"
                title="Created by topology correlation"
                className="inline-flex items-center gap-1"
              >
                <TbTopologyStar3 className="size-4" />
                Topology
              </Badge>
            )}
            {incident.rule_is_deleted && (
              <Badge
                variant="warning"
                size="xs"
                title={`Created by deleted rule ${incident.rule_name}`}
                className="inline-flex items-center gap-1"
              >
                <TbInfoCircle className="size-4" />
                Orphaned
              </Badge>
            )}
          </div>
          {incident.is_candidate && (
            <div className="space-x-1 flex flex-row items-center justify-center">
              <Button
                size="xs"
                title="Confirm incident"
                variant="secondary"
                icon={MdDone}
                onClick={(e: React.MouseEvent) => {
                  e.preventDefault();
                  e.stopPropagation();
                  confirmPredictedIncident(incident.id!);
                }}
              >
                Confirm
              </Button>
              <Button
                size="xs"
                variant="secondary"
                tooltip="Discard"
                icon={MdBlock}
                onClick={async (e: React.MouseEvent) => {
                  e.preventDefault();
                  e.stopPropagation();
                  const success = await deleteIncident(incident.id);
                  if (success) {
                    router.push("/incidents");
                  }
                }}
              />
            </div>
          )}
        </div>
      </header>
      <IncidentOverview incident={incident} />
      <Modal
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        className="w-[600px]"
        title="Edit Incident"
      >
        <CreateOrUpdateIncidentForm
          incidentToEdit={incident}
          exitCallback={handleFinishEdit}
        />
      </Modal>
      <ManualRunWorkflowModal
        incident={runWorkflowModalIncident}
        onClose={() => setRunWorkflowModalIncident(null)}
      />
    </CopilotKit>
  );
}
