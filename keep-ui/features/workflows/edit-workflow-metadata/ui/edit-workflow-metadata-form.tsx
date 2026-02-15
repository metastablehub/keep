import { Button, Textarea, TextInput } from "@/components/ui";
import { Workflow } from "@/shared/api/workflows";
import { useState } from "react";

export function EditWorkflowMetadataForm({
  workflow,
  onCancel,
  onSubmit,
}: {
  workflow: Pick<Workflow, "id" | "name" | "description">;
  onCancel: () => void;
  onSubmit: (
    workflowId: string,
    { name, description }: { name: string; description: string }
  ) => void;
}) {
  const [name, setName] = useState(workflow.name);
  const [description, setDescription] = useState(workflow.description);
  const isSubmitEnabled = !!name && !!description;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(workflow.id, { name, description });
  };

  return (
    <form className="py-2" onSubmit={handleSubmit}>
      <p className="text-gray-500 dark:text-gray-400">Workflow Metadata</p>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500 mb-2">
          Name<span className="text-red-500 text-xs">*</span>
        </p>
        <TextInput
          placeholder="Workflow Name"
          required={true}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500 mb-2">Description</p>
        <Textarea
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
