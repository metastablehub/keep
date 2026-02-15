"use client";

import { InformationCircleIcon } from "@heroicons/react/24/outline";
// TODO: Migrate NumberInput from @tremor/react - using input type="number" for now
import {
  Divider,
  Button,
  Switch,
  Badge,
} from "@/components/tremor-raw";
import { TextInput } from "@/components/ui/TextInput";
import { Textarea } from "@/components/ui/Textarea";
import { FormEvent, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { ExtractionRule } from "./model";
import { useExtractions } from "utils/hooks/useExtractionRules";
import { AlertsRulesBuilder } from "@/features/presets/presets-manager";
import { useApi } from "@/shared/lib/hooks/useApi";
import { showErrorToast } from "@/shared/ui";
import { useConfig } from "@/utils/hooks/useConfig";
import { extractNamedGroups } from "@/shared/lib/regex-utils";

interface Props {
  extractionToEdit: ExtractionRule | null;
  editCallback: (rule: ExtractionRule | null) => void;
}

export default function CreateOrUpdateExtractionRule({
  extractionToEdit,
  editCallback,
}: Props) {
  const api = useApi();
  const { mutate } = useExtractions();
  const [extractionName, setExtractionName] = useState<string>("");
  const [isPreFormatting, setIsPreFormatting] = useState<boolean>(false);
  const [mapDescription, setMapDescription] = useState<string>("");
  const [condition, setCondition] = useState<string>("");
  const [attribute, setAttribute] = useState<string>("");
  const [regex, setRegex] = useState<string>("");
  const [extractedAttributes, setExtractedAttributes] = useState<string[]>([]);
  const [priority, setPriority] = useState<number>(0);
  const { data: config } = useConfig();

  const editMode = extractionToEdit !== null;

  useEffect(() => {
    if (regex) {
      const extracted = extractNamedGroups(regex);
      setExtractedAttributes(extracted);
    }
  }, [regex]);

  useEffect(() => {
    if (extractionToEdit) {
      setExtractionName(extractionToEdit.name);
      setMapDescription(extractionToEdit.description ?? "");
      setPriority(extractionToEdit.priority);
      setIsPreFormatting(extractionToEdit.pre);
      setAttribute(extractionToEdit.attribute);
      setRegex(extractionToEdit.regex);
      setCondition(extractionToEdit.condition ?? "");
    }
  }, [extractionToEdit]);

  const clearForm = () => {
    setExtractionName("");
    setMapDescription("");
    setPriority(0);
    setIsPreFormatting(false);
    setRegex("");
    setAttribute("");
    setCondition("");
    setExtractedAttributes([]);
  };

  const addExtraction = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const response = await api.post("/extraction", {
        priority: priority,
        name: extractionName,
        description: mapDescription,
        pre: isPreFormatting,
        attribute: attribute,
        regex: regex,
        condition: condition,
      });
      exitEditOrCreateMode();
      clearForm();
      mutate();
      toast.success("Extraction rule created successfully");
    } catch (error) {
      showErrorToast(error, "Failed to create extraction rule");
    }
  };

  // This is the function that will be called on submitting the form in the editMode, it sends a PUT request to the backennd.
  const updateExtraction = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const response = await api.put(`/extraction/${extractionToEdit?.id}`, {
        priority: priority,
        name: extractionName,
        description: mapDescription,
        pre: isPreFormatting,
        attribute: attribute,
        regex: regex,
        condition: condition,
      });
      exitEditOrCreateMode();
      mutate();
      toast.success("Extraction updated successfully");
    } catch (error) {
      showErrorToast(error, "Failed to update extraction");
    }
  };

  const exitEditOrCreateMode = async () => {
    editCallback(null);
    clearForm();
  };

  const submitEnabled = (): boolean => {
    return (
      !!extractionName &&
      extractedAttributes.length > 0 &&
      !!regex &&
      !!attribute
    );
  };

  return (
    <form
      className="py-2 h-full overflow-y-auto"
      onSubmit={editMode ? updateExtraction : addExtraction}
    >
      <p className="text-gray-500 dark:text-gray-400">Extraction Metadata</p>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500">
          Name<span className="text-red-500 text-xs">*</span>
        </p>
        <TextInput
          placeholder="Extraction Name"
          required={true}
          value={extractionName}
          onChange={(e) => setExtractionName(e.target.value)}
        />
      </div>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500">Description</p>
        <Textarea
          placeholder="Extraction Description"
          value={mapDescription}
          onChange={(e) => setMapDescription(e.target.value)}
        />
      </div>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500">
          Priority
          <InformationCircleIcon
            className="size-4 text-gray-500 inline ml-1"
            title="Higher priority will be executed first"
          />
        </p>
        <input
          type="number"
          placeholder="Priority"
          required={true}
          value={priority}
          onChange={(e) => setPriority(parseInt(e.target.value, 10) || 0)}
          min={0}
          max={100}
          className="w-full rounded-md border border-gray-300 dark:border-gray-800 px-3 py-2 text-sm"
        />
      </div>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500">
          Pre-formatting
          <InformationCircleIcon
            className="size-4 text-gray-500 inline ml-1"
            title="Whether this rule should be applied before or after the alert is standardized."
          />
        </p>
        <Switch checked={isPreFormatting} onCheckedChange={setIsPreFormatting} />
      </div>
      <Divider />
      <p className="text-gray-500 dark:text-gray-400 mt-2.5 flex items-center">
        Extraction Definition{" "}
        <a
          href={`${
            config?.KEEP_DOCS_URL || "https://docs.keephq.dev"
          }/overview/enrichment/extraction`}
          target="_blank"
        >
          <InformationCircleIcon
            className="size-5 text-gray-500"
            title="See extractions documentation for more information"
          />
        </a>
      </p>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500">
          Attribute<span className="text-red-500 text-xs">*</span>
        </p>
        <TextInput
          placeholder="Event attribute name to extract from"
          required={true}
          value={attribute}
          onChange={(e) => setAttribute(e.target.value)}
        />
      </div>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500">
          Regex<span className="text-red-500 text-xs">*</span>
          <a
            href="https://docs.python.org/3.11/library/re.html#match-objects"
            target="_blank"
          >
            <InformationCircleIcon
              className="size-4 text-gray-500 inline ml-1"
              title="Python regex pattern for group matching"
            />
          </a>
        </p>
        <TextInput
          placeholder="The regex rule to extract by"
          required={true}
          value={regex}
          error={extractedAttributes.length === 0 && regex !== ""}
          errorMessage="Invalid regex pattern. Must contain named groups."
          onChange={(e) => setRegex(e.target.value)}
        />
      </div>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500">
          Condition
          <a
            href={`${
              config?.KEEP_DOCS_URL || "https://docs.keephq.dev"
            }/overview/presets`}
            target="_blank"
          >
            <InformationCircleIcon
              className="size-4 text-gray-500 inline ml-1"
              title="CEL based condition"
            />
          </a>
        </p>
        <div className="mb-5">
          <AlertsRulesBuilder
            defaultQuery={condition}
            updateOutputCEL={setCondition}
            showSave={false}
            showSqlImport={false}
            showToast={true}
            shouldSetQueryParam={false}
          />
        </div>
      </div>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500">Extracted Attributes</p>
        <p className="text-sm text-gray-500 dark:text-gray-500 text-xs">
          (I.e., attributes that will be added to matching incoming events)
        </p>
        <div className="flex flex-col gap-1 py-1">
          {extractedAttributes.length === 0 ? (
            <Badge variant="neutral">...</Badge>
          ) : (
            extractedAttributes.map((attr) => (
              <Badge key={attr} variant="warning">
                {attr}
              </Badge>
            ))
          )}
        </div>
      </div>
      <div className={"space-x-1 flex flex-row justify-end items-center"}>
        <Button
          size="xs"
          variant="secondary"
          onClick={exitEditOrCreateMode}
        >
          Cancel
        </Button>
        <Button
          disabled={!submitEnabled()}
          color="blue"
          size="xs"
          type="submit"
        >
          {editMode ? "Update" : "Create"}
        </Button>
      </div>
    </form>
  );
}
