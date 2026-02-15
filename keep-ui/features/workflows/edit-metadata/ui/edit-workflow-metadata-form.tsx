import { Button, Textarea, TextInput } from "@/components/ui";
import { WorkflowMetadata } from "@/entities/workflows";
import { useState } from "react";

export function EditWorkflowMetadataForm({
  workflow,
  onCancel,
  onSubmit,
}: {
  workflow: WorkflowMetadata;
  onCancel: () => void;
  onSubmit: ({
    name,
    description,
  }: {
    name: string;
    description: string;
  }) => void;
}) {
  const [name, setName] = useState(workflow.name);
  const [description, setDescription] = useState(workflow.description);
  const isSubmitEnabled = !!name.trim() && !!description.trim();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit({ name: name.trim(), description: description.trim() });
  };

  return (
    <form className="py-2" onSubmit={handleSubmit}>
      <p className="text-gray-500 dark:text-gray-400">Workflow Metadata</p>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500 mb-2">
          Name<span className="text-red-500 text-xs">*</span>
        </p>
        <TextInput
          required
          placeholder="Workflow Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500 mb-2">Description</p>
        <Textarea
          required
          placeholder="Workflow Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className="mt-auto pt-6 space-x-1 flex flex-row justify-end items-center">
        <Button size="xs" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          disabled={!isSubmitEnabled}
          variant="primary"
          size="xs"
          type="submit"
        >
          Update
        </Button>
      </div>
    </form>
  );
}
