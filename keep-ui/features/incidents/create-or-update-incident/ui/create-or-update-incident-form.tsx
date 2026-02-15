"use client";

import {
  Divider,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
} from "@/components/tremor-raw";
import { TextInput } from "@/components/ui/TextInput";
import { Button } from "@/components/ui";
import { FormEvent, useEffect, useState } from "react";
import { useUsers } from "@/entities/users/model/useUsers";
import { useIncidentActions } from "@/entities/incidents/model";
import type { IncidentDto } from "@/entities/incidents/model";
import { getIncidentName } from "@/entities/incidents/lib/utils";
import "react-quill-new/dist/quill.snow.css";
import "./react-quill-override.css";
import { useSession } from "next-auth/react";
import dynamic from "next/dynamic";
import { IncidentSeveritySelect } from "@/features/incidents/change-incident-severity";
import { Severity } from "@/entities/incidents/model/models";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

interface Props {
  incidentToEdit: IncidentDto | null;
  createCallback?: (id: string) => void;
  exitCallback?: () => void;
}

export function CreateOrUpdateIncidentForm({
  incidentToEdit,
  createCallback,
  exitCallback,
}: Props) {
  const [incidentSeverity, setIncidentSeverity] = useState<Severity>(
    Severity.Critical
  );
  const { data: session } = useSession();
  const currentUser = session?.user;
  const [incidentName, setIncidentName] = useState<string>("");
  const [incidentUserSummary, setIncidentUserSummary] = useState<string>("");
  const [incidentAssignee, setIncidentAssignee] = useState<string>(currentUser?.email || "");
  const [resolveOnAlertsResolved, setResolveOnAlertsResolved] =
    useState<string>("all");
  const { data: users = [] } = useUsers();
  const { addIncident, updateIncident } = useIncidentActions();

    // Sort users alphabetically
  const sortedUsers = [...users].sort((a, b) =>
    (a.name || a.email).localeCompare(b.name || b.email)
  );
  const editMode = incidentToEdit !== null;

  // Display cancel btn if editing or we need to cancel for another reason (eg. going one step back in the modal etc.)
  const cancellable = editMode || exitCallback;

  useEffect(() => {
    if (incidentToEdit) {
      setIncidentName(getIncidentName(incidentToEdit));
      setIncidentUserSummary(
        incidentToEdit.user_summary ?? incidentToEdit.generated_summary ?? ""
      );
      setIncidentAssignee(incidentToEdit.assignee ?? "");
      setResolveOnAlertsResolved(incidentToEdit.resolve_on ?? "all");
    }
  }, [incidentToEdit]);

  const clearForm = () => {
    setIncidentName("");
    setIncidentUserSummary("");
    setIncidentAssignee("");
    setResolveOnAlertsResolved("all");
  };

  // If the Incident is successfully updated or the user cancels the update we exit the editMode and set the editRule in the incident.tsx to null.
  const exitEditMode = () => {
    exitCallback?.();
    clearForm();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (editMode) {
      await updateIncident(
        incidentToEdit!.id,
        {
          user_generated_name: incidentName,
          user_summary: incidentUserSummary,
          assignee: incidentAssignee,
          resolve_on: resolveOnAlertsResolved,
          same_incident_in_the_past_id:
            incidentToEdit!.same_incident_in_the_past_id,
        },
        false
      );
      exitEditMode();
    } else {
      try {
        const newIncident = await addIncident({
          user_generated_name: incidentName,
          user_summary: incidentUserSummary,
          assignee: incidentAssignee,
          resolve_on: resolveOnAlertsResolved,
          severity: incidentSeverity,
        });
        createCallback?.(newIncident.id);
        exitEditMode();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const submitEnabled = (): boolean => {
    return !!incidentName;
  };

  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "list",
    "bullet",
    "link",
    "align",
    "blockquote",
    "code-block",
    "color",
  ];

  const modules = {
    toolbar: [
      [{ header: "1" }, { header: "2" }],
      [{ list: "ordered" }, { list: "bullet" }],
      ["bold", "italic", "underline"],
      ["link"],
      [{ align: [] }],
      ["blockquote", "code-block"], // Add quote and code block options to the toolbar
      [{ color: [] }], // Add color option to the toolbar
    ],
  };

  return (
    <form className="py-2" onSubmit={handleSubmit}>
      <p className="text-gray-500 dark:text-gray-400">Incident Metadata</p>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500 mb-2">Severity</p>
        <IncidentSeveritySelect
          value={incidentSeverity}
          onChange={setIncidentSeverity}
        />
      </div>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500 mb-2">
          Name<span className="text-red-500 text-xs">*</span>
        </p>
        <TextInput
          placeholder="Incident Name"
          required={true}
          value={incidentName}
          onChange={(e) => setIncidentName(e.target.value)}
        />
      </div>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500 mb-2">Summary</p>
        <ReactQuill
          value={incidentUserSummary}
          onChange={(value: string) => setIncidentUserSummary(value)}
          theme="snow" // Use the Snow theme
          modules={modules}
          formats={formats} // Add formats
          placeholder="What happened?"
          className="border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm"
        />
      </div>

      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500 mb-2">Assignee</p>
        {sortedUsers.length > 0 ? (
          <Select
            value={incidentAssignee}
            onValueChange={setIncidentAssignee}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select assignee" />
            </SelectTrigger>
            <SelectContent>
            {sortedUsers.map((user) => (
              <SelectItem key={user.email} value={user.email}>
                {user.name || user.email}
              </SelectItem>
            ))}
            </SelectContent>
          </Select>
        ) : (
          <TextInput
            placeholder="Who is responsible"
            value={incidentAssignee}
            onChange={(e) => setIncidentAssignee(e.target.value)}
          />
        )}
      </div>

      <div className="mt-2.5">
        <div className="flex items-center space-x-2">
          <Switch
            id="resolve-on-alerts"
            name="resolve-on-alerts"
            checked={resolveOnAlertsResolved === "all_resolved"}
            onCheckedChange={() =>
              setResolveOnAlertsResolved(
                resolveOnAlertsResolved === "all_resolved"
                  ? "never"
                  : "all_resolved"
              )
            }
          />
          <p className="text-sm text-gray-500 dark:text-gray-500">Resolve when all alerts are resolved</p>
        </div>
      </div>

      <Divider />

      <div className="mt-auto pt-6 space-x-1 flex flex-row justify-end items-center">
        {cancellable && (
          <Button
            size="xs"
            variant="secondary"
            onClick={exitEditMode}
          >
            Cancel
          </Button>
        )}
        <Button
          disabled={!submitEnabled()}
          size="xs"
          type="submit"
        >
          {editMode ? "Update" : "Create"}
        </Button>
      </div>
    </form>
  );
}
