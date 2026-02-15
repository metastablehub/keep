import { Trashcan } from "@/components/icons";
import { Preset } from "@/entities/presets/model";
import {
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
} from "@/components/tremor-raw";
import { TextInput } from "@/components/ui/TextInput";
import { useEffect, useMemo, useState } from "react";
import {
  Controller,
  get,
  useForm,
  useWatch,
  useFieldArray,
} from "react-hook-form";
import { LayoutItem, Threshold, PresetPanelType } from "../../types";
import ColumnsSelection from "./columns-selection";

interface PresetForm {
  selectedPreset: string;
  countOfLastAlerts: string;
  thresholds: Threshold[];
  presetPanelType: PresetPanelType;
  showFiringOnly: boolean;
  customLink?: string;
}

export interface PresetWidgetFormProps {
  editingItem?: any;
  presets: Preset[];
  onChange: (formState: any, isValid: boolean) => void;
}

export const PresetWidgetForm: React.FC<PresetWidgetFormProps> = ({
  editingItem,
  presets,
  onChange,
}: PresetWidgetFormProps) => {
  const {
    control,
    formState: { errors, isValid },
    register,
  } = useForm<PresetForm>({
    defaultValues: {
      selectedPreset: editingItem?.preset?.id,
      countOfLastAlerts: editingItem
        ? editingItem.preset.countOfLastAlerts || 0
        : 5,
      thresholds: editingItem?.thresholds || [
        { value: 0, color: "#10b981" }, // Bold emerald green
        { value: 20, color: "#dc2626" }, // Bold red
      ],
      presetPanelType: editingItem?.presetPanelType || PresetPanelType.ALERT_TABLE,
      showFiringOnly: editingItem?.showFiringOnly ?? false,
      customLink: editingItem?.customLink || "",
    },
  });
  const [presetColumns, setPresetColumns] = useState<string[] | undefined>(
    editingItem ? editingItem.presetColumns : undefined
  );

  const { fields, append, remove, move, replace } = useFieldArray({
    control,
    name: "thresholds",
  });

  const formValues = useWatch({ control });

  const normalizedFormValues = useMemo(() => {
    return {
      countOfLastAlerts: parseInt(formValues.countOfLastAlerts || "0"),
      selectedPreset: presets.find((p) => p.id === formValues.selectedPreset),
      presetColumns,
      thresholds: formValues.thresholds?.map((t) => ({
        ...t,
        value: parseInt(t.value?.toString() as string, 10) || 0,
      })),
      presetPanelType: formValues.presetPanelType || PresetPanelType.ALERT_TABLE,
      showFiringOnly: formValues.showFiringOnly ?? false,
      customLink: formValues.customLink || "",
    };
  }, [formValues, presetColumns]);

  function getLayoutValues(): LayoutItem {
    if (editingItem) {
      return {} as LayoutItem;
    }

    const isAlertTable = normalizedFormValues.presetPanelType === PresetPanelType.ALERT_TABLE;
    const isAlertCountPanel = normalizedFormValues.presetPanelType === PresetPanelType.ALERT_COUNT_PANEL;
    
    if (isAlertCountPanel) {
      // Narrower, more compact layout for count panels with no minimum width
      return {
        w: 4,
        h: 3,
        minW: 0,
        minH: 2,
        static: false,
      } as LayoutItem;
    }
    
    // Original layout for alert tables
    const itemHeight = isAlertTable && normalizedFormValues.countOfLastAlerts > 0 ? 6 : 4;
    const itemWidth = isAlertTable && normalizedFormValues.countOfLastAlerts > 0 ? 8 : 6;

    return {
      w: itemWidth,
      h: itemHeight,
      minW: 4,
      minH: 4,
      static: false,
    } as LayoutItem;
  }

  useEffect(() => {
    onChange(
      {
        ...getLayoutValues(),
        preset: {
          ...normalizedFormValues.selectedPreset,
          countOfLastAlerts: normalizedFormValues.countOfLastAlerts,
        },
        presetColumns: normalizedFormValues.presetColumns,
        thresholds: normalizedFormValues.thresholds,
        presetPanelType: normalizedFormValues.presetPanelType,
        showFiringOnly: normalizedFormValues.showFiringOnly,
        customLink: normalizedFormValues.customLink,
      },
      isValid
    );
  }, [normalizedFormValues, isValid]);

  const handleThresholdBlur = () => {
    const reorderedThreesholds = formValues?.thresholds
      ?.map((t) => ({
        ...t,
        value: parseInt(t.value?.toString() as string, 10) || 0,
      }))
      .sort((a, b) => a.value - b.value);
    if (!reorderedThreesholds) {
      return;
    }
    replace(reorderedThreesholds as any);
  };

  const handleAddThreshold = () => {
    const maxThreshold = Math.max(
      ...(formValues.thresholds?.map((t) => t.value) as any),
      0
    );
    append({ value: maxThreshold + 10, color: "#000000" });
  };

  return (
    <>
      <div className="mb-4 mt-2">
        <p className="text-gray-500 dark:text-gray-400">Preset</p>
        <Controller
          name="selectedPreset"
          control={control}
          rules={{
            required: {
              value: true,
              message: "Preset selection is required",
            },
          }}
          render={({ field }) => (
            <Select
              value={field.value}
              onValueChange={field.onChange}
              disabled={field.disabled}
            >
              <SelectTrigger hasError={!!get(errors, "selectedPreset.message")}>
                <SelectValue placeholder="Select a preset" />
              </SelectTrigger>
              <SelectContent>
              {presets.map((preset) => (
                <SelectItem key={preset.id} value={preset.id}>
                  {preset.name}
                </SelectItem>
              ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>
      <div className="mb-4 mt-2">
        <p className="text-gray-500 dark:text-gray-400">Panel Type</p>
        <Controller
          name="presetPanelType"
          control={control}
          rules={{
            required: {
              value: true,
              message: "Panel type selection is required",
            },
          }}
          render={({ field }) => (
            <Select
              value={field.value}
              onValueChange={field.onChange}
              disabled={field.disabled}
            >
              <SelectTrigger hasError={!!get(errors, "presetPanelType.message")}>
                <SelectValue placeholder="Select a panel type" />
              </SelectTrigger>
              <SelectContent>
              <SelectItem value={PresetPanelType.ALERT_TABLE}>
                Alert Table
              </SelectItem>
              <SelectItem value={PresetPanelType.ALERT_COUNT_PANEL}>
                Alert Count Panel
              </SelectItem>
              </SelectContent>
            </Select>
          )}
        />
      </div>
      {formValues.presetPanelType === PresetPanelType.ALERT_COUNT_PANEL && (
        <>
          <div className="mb-4 mt-2">
            <div className="flex items-center justify-between">
              <p className="text-gray-500 dark:text-gray-400">Show Firing Alerts Only</p>
              <Controller
                name="showFiringOnly"
                control={control}
                render={({ field }) => (
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                )}
              />
            </div>
          </div>
          <div className="mb-4 mt-2">
            <p className="text-gray-500 dark:text-gray-400">Custom Link (optional)</p>
            <Controller
              name="customLink"
              control={control}
              render={({ field }) => (
                <TextInput
                  {...field}
                  placeholder="https://example.com or leave empty for preset link"
                  type="url"
                />
              )}
            />
          </div>
        </>
      )}
      {formValues.presetPanelType === PresetPanelType.ALERT_TABLE && (
        <>
          <div className="mb-4 mt-2">
            <p className="text-gray-500 dark:text-gray-400">Last alerts count to display</p>
            <Controller
              name="countOfLastAlerts"
              control={control}
              rules={{
                required: {
                  value: true,
                  message: "Preset selection is required",
                },
              }}
              render={({ field }) => (
                <TextInput
              {...field}
              error={!!get(errors, "countOfLastAlerts.message")}
              errorMessage={get(errors, "countOfLastAlerts.message")}
              onBlur={handleThresholdBlur}
              type="number"
              placeholder="Value indicating how many alerts to display in widget"
              required
            />
          )}
        />
      </div>
      <ColumnsSelection
        selectedColumns={presetColumns}
        onChange={(selectedColumns) => setPresetColumns(selectedColumns)}
      ></ColumnsSelection>
        </>
      )}
      <div className="mb-4">
        <div className="flex items-center justify-between">
          <p className="text-gray-500 dark:text-gray-400">Thresholds</p>
          <Button
            variant="secondary"
            type="button"
            onClick={handleAddThreshold}
          >
            +
          </Button>
        </div>
        <div className="mt-4">
          {fields.map((field, index) => (
            <div key={field.id} className="flex items-center space-x-2 mb-2">
              <TextInput
                {...register(`thresholds.${index}.value`, { required: true })}
                onBlur={handleThresholdBlur}
                placeholder="Threshold value"
                type="number"
                required
              />
              <input
                type="color"
                {...register(`thresholds.${index}.color`, { required: true })}
                className="w-10 h-10 p-1 border"
                required
              />
              {fields.length > 1 && (
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="p-2"
                >
                  <Trashcan className="h-5 w-5 text-orange-500" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
