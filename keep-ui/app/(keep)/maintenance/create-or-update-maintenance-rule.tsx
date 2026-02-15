import {
  Divider,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/tremor-raw";
/* TODO: MultiSelect, MultiSelectItem - migrate per mapping rules */
import { MultiSelect, MultiSelectItem } from "@tremor/react";
import { Button, Switch } from "@/components/tremor-raw";
import { TextInput } from "@/components/ui/TextInput";
import { Textarea } from "@/components/ui/Textarea";
import { FormEvent, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { MaintenanceRule } from "./model";
import { useMaintenanceRules } from "utils/hooks/useMaintenanceRules";
import { AlertsRulesBuilder } from "@/features/presets/presets-manager";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useRouter } from "next/navigation";
import { useApi } from "@/shared/lib/hooks/useApi";
import { showErrorToast } from "@/shared/ui";
import { Status } from "@/entities/alerts/model";
import { capitalize } from "@/utils/helpers";

interface Props {
  maintenanceToEdit: MaintenanceRule | null;
  editCallback: (rule: MaintenanceRule | null) => void;
}

const DEFAULT_IGNORE_STATUSES = [
    "resolved",
    "acknowledged",
]

export default function CreateOrUpdateMaintenanceRule({
  maintenanceToEdit,
  editCallback,
}: Props) {
  const api = useApi();
  const { mutate } = useMaintenanceRules();
  const [maintenanceName, setMaintenanceName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [celQuery, setCelQuery] = useState<string>("");
  const [startTime, setStartTime] = useState<Date | null>(new Date());
  const [endInterval, setEndInterval] = useState<number>(5);
  const [intervalType, setIntervalType] = useState<string>("minutes");
  const [enabled, setEnabled] = useState<boolean>(true);
  const [suppress, setSuppress] = useState<boolean>(false);
  const [ignoreStatuses, setIgnoreStatuses] = useState<string[]>(DEFAULT_IGNORE_STATUSES);
  const editMode = maintenanceToEdit !== null;
  const router = useRouter();
  useEffect(() => {
    if (maintenanceToEdit) {
      setMaintenanceName(maintenanceToEdit.name);
      setDescription(maintenanceToEdit.description ?? "");
      setCelQuery(maintenanceToEdit.cel_query);
      setStartTime(new Date(maintenanceToEdit.start_time));
      setSuppress(maintenanceToEdit.suppress);
      setEnabled(maintenanceToEdit.enabled);
      setIgnoreStatuses(maintenanceToEdit.ignore_statuses);
      if (maintenanceToEdit.duration_seconds) {
        setEndInterval(maintenanceToEdit.duration_seconds / 60);
      }
    }
  }, [maintenanceToEdit]);

  const clearForm = () => {
    setMaintenanceName("");
    setDescription("");
    setCelQuery("");
    setStartTime(new Date());
    setEndInterval(5);
    setSuppress(false);
    setEnabled(true);
    setIgnoreStatuses([]);
    router.replace("/maintenance");
  };

  const calculateDurationInSeconds = () => {
    let durationInSeconds = 0;
    switch (intervalType) {
      case "seconds":
        durationInSeconds = endInterval;
        break;
      case "minutes":
        durationInSeconds = endInterval * 60;
        break;
      case "hours":
        durationInSeconds = endInterval * 60 * 60;
        break;
      case "days":
        durationInSeconds = endInterval * 60 * 60 * 24;
        break;
      default:
        console.error("Invalid interval type");
    }
    return durationInSeconds;
  };

  const addMaintenanceRule = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const response = await api.post("/maintenance", {
        name: maintenanceName,
        description: description,
        cel_query: celQuery,
        start_time: startTime,
        duration_seconds: calculateDurationInSeconds(),
        suppress: suppress,
        enabled: enabled,
        ignore_statuses: ignoreStatuses,
      });
      clearForm();
      mutate();
      toast.success("Maintenance rule created successfully");
    } catch (error) {
      showErrorToast(error, "Failed to create maintenance rule");
    }
  };

  const updateMaintenanceRule = async (e: FormEvent) => {
    e.preventDefault();
    if (!maintenanceToEdit?.id) {
      showErrorToast(new Error("No maintenance rule selected for update"));
      return;
    }
    try {
      const response = await api.put(`/maintenance/${maintenanceToEdit.id}`, {
        name: maintenanceName,
        description: description,
        cel_query: celQuery,
        start_time: startTime,
        duration_seconds: calculateDurationInSeconds(),
        suppress: suppress,
        enabled: enabled,
        ignore_statuses: ignoreStatuses,
      });
      exitEditMode();
      mutate();
      toast.success("Maintenance rule updated successfully");
    } catch (error) {
      showErrorToast(error, "Failed to update maintenance rule");
    }
  };

  const exitEditMode = () => {
    editCallback(null);
    clearForm();
  };

  const submitEnabled = (): boolean => {
    return !!maintenanceName && !!celQuery && !!startTime;
  };

  const ignoreText = !suppress
    ? "Alerts will not show in feed"
    : "Alerts will show in suppressed status";

  return (
    <form
      className="py-2"
      onSubmit={editMode ? updateMaintenanceRule : addMaintenanceRule}
    >
      <p className="text-gray-500 dark:text-gray-400">Maintenance Rule Metadata</p>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500">
          Name<span className="text-red-500 text-xs">*</span>
        </p>
        <TextInput
          placeholder="Maintenance Name"
          required={true}
          value={maintenanceName}
          onChange={(e) => setMaintenanceName(e.target.value)}
        />
      </div>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500">Description</p>
        <Textarea
          placeholder="Maintenance Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className="mt-2.5">
        <AlertsRulesBuilder
          defaultQuery={celQuery}
          updateOutputCEL={setCelQuery}
          showSave={false}
          showSqlImport={false}
        />
      </div>

      <div className="mt-2.5">
        <MultiSelect value={ignoreStatuses} onValueChange={setIgnoreStatuses}>
          {Object.values(Status).map((value) => {
            return <MultiSelectItem key={value} value={value}>{capitalize(value)}</MultiSelectItem>
          })}
        </MultiSelect>
      </div>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500">
          Start At<span className="text-red-500 text-xs">*</span>
        </p>
        <DatePicker
          onChange={(date) => setStartTime(date)}
          showTimeSelect
          selected={startTime}
          timeFormat="p"
          timeIntervals={15}
          minDate={new Date()}
          timeCaption="Time"
          dateFormat="MMMM d, yyyy h:mm:ss aa"
          inline
        />
      </div>
      <div className="mt-2.5">
        <p className="text-sm text-gray-500 dark:text-gray-500">
          End After<span className="text-red-500 text-xs">*</span>
        </p>
        <div className="flex gap-2">
          <input
            type="number"
            value={endInterval}
            onChange={(e) => setEndInterval(Number(e.target.value) || 0)}
            min={1}
            className="w-full rounded-md border border-gray-300 dark:border-gray-800 px-3 py-2 text-sm"
          />
          <Select value={intervalType} onValueChange={setIntervalType}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="minutes">Minutes</SelectItem>
              <SelectItem value="hours">Hours</SelectItem>
              <SelectItem value="days">Days</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <p className="text-xs text-red-400">
          * Please adjust when editing existing maintenance rule, as this is
          calculated upon submit.
        </p>
      </div>
      <div className="flex items-center space-x-3 mt-2.5 w-[300px] justify-between">
        <label
          htmlFor="ignoreSwitch"
          className="text-sm text-gray-700 dark:text-gray-300"
        >
          {ignoreText}
        </label>
        <Switch id="ignoreSwitch" checked={suppress} onCheckedChange={setSuppress} />
      </div>
      <div className="flex items-center space-x-3 w-[300px] justify-between mt-2.5">
        <label
          htmlFor="enabledSwitch"
          className="text-sm text-gray-700 dark:text-gray-300"
        >
          Whether this rule is enabled or not
        </label>
        <Switch id="enabledSwitch" checked={enabled} onCheckedChange={setEnabled} />
      </div>
      <Divider />
      <div className={"space-x-1 flex flex-row justify-end items-center"}>
        {editMode ? (
          <Button
            size="xs"
            variant="secondary"
            onClick={exitEditMode}
          >
            Cancel
          </Button>
        ) : null}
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
