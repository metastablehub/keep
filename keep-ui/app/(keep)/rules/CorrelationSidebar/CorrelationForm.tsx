/* TODO: MultiSelect, MultiSelectItem - migrate per mapping rules */
import { MultiSelect, MultiSelectItem } from "@tremor/react";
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
import { Controller, get, useFormContext } from "react-hook-form";
import { AlertDto } from "@/entities/alerts/model";
import { QuestionMarkCircleIcon } from "@heroicons/react/24/outline";
import React from "react";
import { CorrelationFormType } from "./types";
import { useTenantConfiguration } from "@/utils/hooks/useTenantConfiguration";
import { useUsers } from "@/entities/users/model/useUsers";
import { Input } from "@/shared/ui";

type CorrelationFormProps = {
  alertsFound: AlertDto[];
  isLoading: boolean;
};

export const CorrelationForm = ({
  alertsFound = [],
  isLoading,
}: CorrelationFormProps) => {
  const {
    control,
    register,
    watch,
    formState: { errors, isSubmitted },
  } = useFormContext<CorrelationFormType>();

  const { data: tenantConfiguration } = useTenantConfiguration();
  const { data: users = [] } = useUsers();

  const getNestedKeys = (obj: any, prefix = ""): string[] => {
    return Object.entries(obj).reduce<string[]>((acc, [key, value]) => {
      const newKey = prefix ? `${prefix}.${key}` : key;
      if (value && typeof value === "object" && !Array.isArray(value)) {
        return [...acc, newKey, ...getNestedKeys(value, newKey)];
      }
      return [...acc, newKey];
    }, []);
  };

  const getMultiLevelKeys = (obj: AlertDto, groupBy: string): string[] => {
    if (!obj || !groupBy) return [];
    const objAsAny = obj as any;
    const key = Object.keys(objAsAny[groupBy])[0];
    return Object.keys(objAsAny[groupBy][key]);
  };

  const keys = [
    ...alertsFound.reduce<Set<string>>((acc, alert) => {
      const alertKeys = getNestedKeys(alert);
      return new Set([...acc, ...alertKeys]);
    }, new Set<string>()),
  ];

  return (
    <div className="flex flex-col gap-y-4 flex-1">
      <fieldset className="grid grid-cols-2">
        <label className="text-sm mr-10 font-medium text-gray-900 dark:text-gray-50">
          Correlation name <span className="text-red-500">*</span>
          <TextInput
            type="text"
            placeholder="Correlation rule name"
            className="mt-2"
            {...register("name", {
              required: { message: "Name is required", value: true },
            })}
            error={isSubmitted && !!get(errors, "name.message")}
            errorMessage={isSubmitted && get(errors, "name.message")}
          />
        </label>

        <span className="grid grid-cols-2 gap-x-2">
          <legend
            className="text-sm font-medium text-gray-900 dark:text-gray-50 flex items-center col-span-2 truncate"
            title="Append to the same Incident if delay between alerts is below"
          >
            Append to the same Incident if delay between alerts is below{" "}
            <Button
              className="cursor-default ml-2"
              type="button"
              title="When the first alert arrives, Encarta calculates the timespan. Any new alert within this timeframe will correlate into the same incident. The timeframe cannot exceed 90 days."
              size="xs"
              variant="light"
            >
              <QuestionMarkCircleIcon className="size-4" aria-hidden="true" />
            </Button>
          </legend>

          <input
            type="number"
            defaultValue={5}
            min={1}
            className="mt-2 w-full rounded-md border border-gray-300 dark:border-gray-800 px-3 py-2 text-sm"
            {...register("timeAmount", { validate: (value) => value > 0 })}
          />
          <Controller
            control={control}
            name="timeUnit"
            render={({ field: { value, onChange } }) => (
              <Select value={value} onValueChange={onChange}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                <SelectItem value="seconds">Seconds</SelectItem>
                <SelectItem value="minutes">Minutes</SelectItem>
                <SelectItem value="hours">Hours</SelectItem>
                <SelectItem value="days">Days</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </span>
      </fieldset>
      <fieldset className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-sm mr-10 font-medium text-gray-900 dark:text-gray-50 flex items-center">
            Incident name template
            <Button
              className="cursor-default ml-2"
              type="button"
              title="You can use alert fields in the template by wrapping them in curly braces, e.g. 'Incident on hosts {{ alert.host }}'. With two alerts from hosts 'host1' and 'host2', the incident name would be 'Incident on hosts host1, host2'. Default: correlation rule name will be used."
              size="xs"
              variant="light"
            >
              <QuestionMarkCircleIcon className="size-4" aria-hidden="true" />
            </Button>
          </label>
          <TextInput
            type="text"
            placeholder="Use Encarta's expressions to create the incident name, for example: 'Incident on hosts {{ alert.host }}' will create an incident name like 'Incident on hosts host1, host2'. Default: correlation rule name will be used."
            className="mt-2"
            {...register("incidentNameTemplate", {
              required: {
                message: "Incident name template is required",
                value: false,
              },
            })}
            error={isSubmitted && !!get(errors, "incidentNameTemplate.message")}
            errorMessage={
              isSubmitted && get(errors, "incidentNameTemplate.message")
            }
          />
        </div>
        <div>
          <label className="text-sm mr-10 font-medium text-gray-900 dark:text-gray-50 flex items-center">
            Incident prefix
            <Button
              className="cursor-default ml-2"
              type="button"
              title="Incident prefix will be added to the incident name with a running number. For example, if the incident prefix is ACME and the incident name is 'Incident on hosts host1, host2', the incident name will be 'ACME-1 - Incident on hosts host1, host2'."
              size="xs"
              variant="light"
            >
              <QuestionMarkCircleIcon className="size-4" aria-hidden="true" />
            </Button>
          </label>
          <TextInput
            type="text"
            placeholder="INC"
            className="mt-2"
            {...register("incidentPrefix", {
              required: {
                message: "Incident prefix is required",
                value: false,
              },
              validate: (value) => {
                if (!value) return true;
                if (value.length > 10) {
                  return "Incident prefix must be less than 10 characters";
                }
                if (!/^[a-zA-Z0-9]+$/.test(value)) {
                  return "Incident prefix must contain only letters and numbers";
                }
                return true;
              },
            })}
            error={isSubmitted && !!get(errors, "incidentPrefix.message")}
            errorMessage={isSubmitted && get(errors, "incidentPrefix.message")}
          />
        </div>
      </fieldset>

      <fieldset className="grid grid-cols-3">
        <div className="mr-10">
          <label
            className="flex items-center text-sm font-medium text-gray-900 dark:text-gray-50 truncate"
            htmlFor="groupedAttributes"
            title="Select attribute(s) to group by"
          >
            Select attribute(s) to group by{" "}
            {keys.length < 1 && (
              <Button
                className="cursor-default ml-2"
                type="button"
                title="Attributes are used to distinguish between incidents. For example, grouping by 'host' will correlate alerts with hostX and hostY into separate incidents. Attributes cannot be calculated without alerts."
                size="xs"
                variant="light"
              >
                <QuestionMarkCircleIcon className="size-4" aria-hidden="true" />
              </Button>
            )}
          </label>
          <Controller
            control={control}
            name="groupedAttributes"
            render={({ field: { value, onChange } }) => (
              <MultiSelect
                className="mt-2"
                value={value}
                onValueChange={onChange}
                disabled={isLoading || !keys.length}
              >
                {keys.map((alertKey) => (
                  <MultiSelectItem key={alertKey} value={alertKey}>
                    {alertKey}
                  </MultiSelectItem>
                ))}
              </MultiSelect>
            )}
          />
        </div>

        <div className="mr-10">
          <label
            className="flex items-center text-sm font-medium text-gray-900 dark:text-gray-50"
            htmlFor="resolveOn"
          >
            Resolve on{" "}
          </label>

          <Controller
            control={control}
            name="resolveOn"
            render={({ field: { value, onChange } }) => (
              <Select value={value} onValueChange={onChange}>
                <SelectTrigger className="mt-2 w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                <SelectItem value="never">No auto-resolution</SelectItem>
                <SelectItem value="all_resolved">
                  All alerts resolved
                </SelectItem>
                <SelectItem value="first_resolved">
                  First alert resolved
                </SelectItem>
                <SelectItem value="last_resolved">
                  Last alert resolved
                </SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </div>

        <div>
          <label
            className="flex items-center text-sm font-medium text-gray-900 dark:text-gray-50"
            htmlFor="resolveOn"
          >
            Start incident on{" "}
          </label>

          <Controller
            control={control}
            name="createOn"
            render={({ field: { value, onChange } }) => (
              <Select value={value} onValueChange={onChange}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                <SelectItem value="any">Any condition met</SelectItem>
                <SelectItem value="all">All conditions met</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </div>

        <div>
          <label
            className="flex items-center text-sm font-medium text-gray-900 dark:text-gray-50 mt-1"
            htmlFor="threshold"
          >
            Alerts threshold{" "}
          </label>

          <Controller
            control={control}
            name="threshold"
            render={({ field: { value, onChange } }) => (
              <Input
                type="number"
                placeholder="1"
                className="mt-2"
                {...register("threshold", {
                  required: {
                    message: "Threshold is required",
                    value: false,
                  },
                  validate: (value) => {
                    if (value <= 0) {
                      return "Threshold should be positive";
                    }
                    return true;
                  },
                })}
              />
            )}
          />
        </div>

        <div className="ml-2.5">
          <label
            className="flex items-center text-sm font-medium text-gray-900 dark:text-gray-50 mt-1"
            htmlFor="assignee"
          >
            Auto-assign to user{" "}
          </label>

          <Controller
            control={control}
            name="assignee"
            render={({ field: { value, onChange } }) => (
              <Select
                value={value || "__no_assignment__"}
                onValueChange={(v) =>
                  onChange(v === "__no_assignment__" ? "" : v)
                }
              >
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="No assignment" />
                </SelectTrigger>
                <SelectContent>
                <SelectItem value="__no_assignment__">No assignment</SelectItem>
                {users.map((user) => (
                  <SelectItem key={user.email} value={user.email}>
                    {user.name || user.email}
                  </SelectItem>
                ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>
      </fieldset>

      <div className="flex items-center space-x-2">
        <Controller
          control={control}
          name="requireApprove"
          render={({ field: { value, onChange } }) => (
            <Switch
              id="requireManualApprove"
              onCheckedChange={onChange}
              checked={value}
            />
          )}
        />

        <label htmlFor="requireManualApprove" className="text-sm text-gray-500">
          <p className="text-sm text-gray-500 dark:text-gray-500">Created incidents require manual approve</p>
        </label>
      </div>
      {tenantConfiguration?.["multi_level_enabled"] && (
        <div className="flex items-center space-x-2">
          <Controller
            control={control}
            name="multiLevel"
            render={({ field: { value, onChange } }) => (
            <Switch
              id="multiLevelCorrelation"
              onCheckedChange={onChange}
              checked={value}
            />
            )}
          />

          <label
            htmlFor="multiLevelCorrelation"
            className="text-sm text-gray-500"
          >
            <p className="text-sm text-gray-500 dark:text-gray-500">Multi-level correlation</p>
          </label>
        </div>
      )}
      {watch("multiLevel") && tenantConfiguration?.["multi_level_enabled"] && (
        <div>
          <label className="text-sm mr-10 font-medium text-gray-900 dark:text-gray-50 flex items-center">
            Multi-level property name
            <span className="text-red-500 ml-1">*</span>
            <Button
              className="cursor-default ml-2"
              type="button"
              title="The property name to use for the multi-level correlation. For example, if the property name is 'host', the correlation will be 'host1, host2'."
              size="xs"
              variant="light"
            >
              <QuestionMarkCircleIcon className="size-4" aria-hidden="true" />
            </Button>
          </label>
          <Controller
            control={control}
            name="multiLevelPropertyName"
            render={({ field: { value, onChange } }) => (
              <Select value={value} onValueChange={onChange}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                {getMultiLevelKeys(
                  alertsFound[0],
                  watch("groupedAttributes")[0]
                ).map((key) => (
                  <SelectItem key={key} value={key}>
                    {key}
                  </SelectItem>
                ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>
      )}
    </div>
  );
};
