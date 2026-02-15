import { useMemo, useRef, useState } from "react";
import {
  Provider,
  ProviderAuthConfig,
  ProviderFormData,
  ProviderFormKVData,
  ProviderFormValue,
  ProviderInputErrors,
} from "@/shared/api/providers";
import {
  Button,
  Card,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/tremor-raw";
import { TextInput } from "@/components/ui/TextInput";
import {
  QuestionMarkCircleIcon,
  ArrowDownOnSquareIcon,
  PlusIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { useConfig } from "@/utils/hooks/useConfig";

export function getRequiredConfigs(
  config: Provider["config"]
): Provider["config"] {
  const configs = Object.entries(config).filter(
    ([_, config]) => config.required && !config.config_main_group
  );
  return Object.fromEntries(configs);
}

export function getOptionalConfigs(
  config: Provider["config"]
): Provider["config"] {
  const configs = Object.entries(config).filter(
    ([_, config]) =>
      !config.required && !config.hidden && !config.config_main_group
  );
  return Object.fromEntries(configs);
}

function getConfigGroup(type: "config_main_group" | "config_sub_group") {
  return (configs: Provider["config"]) => {
    return Object.entries(configs).reduce(
      (acc: Record<string, Provider["config"]>, [key, config]) => {
        const group = config[type];
        if (!group) return acc;
        acc[group] ??= {};
        acc[group][key] = config;
        return acc;
      },
      {}
    );
  };
}

export const getConfigByMainGroup = getConfigGroup("config_main_group");
export const getConfigBySubGroup = getConfigGroup("config_sub_group");

export function GroupFields({
  groupName,
  fields,
  data,
  errors,
  disabled,
  onChange,
}: {
  groupName: string;
  fields: Provider["config"];
  data: ProviderFormData;
  errors: ProviderInputErrors;
  disabled: boolean;
  onChange: (key: string, value: ProviderFormValue) => void;
}) {
  const subGroups = useMemo(() => getConfigBySubGroup(fields), [fields]);

  if (Object.keys(subGroups).length === 0) {
    // If no subgroups, render fields directly
    return (
      <Card className="mt-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50 capitalize"> {groupName} </h3>
        {Object.entries(fields).map(([field, config]) => (
          <div className="mt-2.5" key={field}>
            <FormField
              id={field}
              config={config}
              value={data[field]}
              error={errors[field]}
              disabled={disabled}
              onChange={onChange}
            />
          </div>
        ))}
      </Card>
    );
  }

  return (
    <Card className="mt-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50 capitalize">{groupName}</h3>
      <Tabs defaultValue={Object.keys(subGroups)[0]} className="mt-2">
        <TabsList>
          {Object.keys(subGroups).map((name) => (
            <TabsTrigger key={name} value={name} className="capitalize">
              {name}
            </TabsTrigger>
          ))}
        </TabsList>
        {Object.entries(subGroups).map(([name, subGroup]) => (
          <TabsContent key={name} value={name}>
              {Object.entries(subGroup).map(([field, config]) => (
                <div className="mt-2.5" key={field}>
                  <FormField
                    id={field}
                    config={config}
                    value={data[field]}
                    error={errors[field]}
                    disabled={disabled}
                    onChange={onChange}
                  />
                </div>
              ))}
          </TabsContent>
        ))}
      </Tabs>
    </Card>
  );
}

export function FormField({
  id,
  config,
  value,
  error,
  disabled,
  title,
  onChange,
}: {
  id: string;
  config: ProviderAuthConfig;
  value: ProviderFormValue;
  error?: string;
  disabled: boolean;
  title?: string;
  onChange: (key: string, value: ProviderFormValue) => void;
}) {
  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    let value;
    const files = event.target.files;
    const name = event.target.name;

    // If the input is a file, retrieve the file object, otherwise retrieve the value
    if (files && files.length > 0) {
      value = files[0]; // Assumes single file upload
    } else {
      value = event.target.value;
    }

    onChange(name, value);
  }

  switch (config.type) {
    case "select":
      return (
        <SelectField
          id={id}
          config={config}
          value={value}
          error={error}
          disabled={disabled}
          onChange={(value) => onChange(id, value)}
        />
      );
    case "form":
      return (
        <KVForm
          id={id}
          config={config}
          value={value}
          error={error}
          disabled={disabled}
          onAdd={(data) => onChange(id, data)}
          onChange={(value) => onChange(id, value)}
        />
      );
    case "file":
      return (
        <FileField
          id={id}
          config={config}
          error={error}
          disabled={disabled}
          onChange={handleInputChange}
        />
      );
    case "switch":
      return (
        <SwitchInput
          id={id}
          config={config}
          value={value}
          disabled={disabled}
          onChange={(value) => onChange(id, value)}
        />
      );
    default:
      return (
        <TextField
          id={id}
          config={config}
          value={value}
          error={error}
          disabled={disabled}
          title={title}
          onChange={handleInputChange}
        />
      );
  }
}

export function TextField({
  id,
  config,
  value,
  error,
  disabled,
  title,
  onChange,
}: {
  id: string;
  config: ProviderAuthConfig;
  value: ProviderFormValue;
  error?: string;
  disabled: boolean;
  title?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const { data: appConfig } = useConfig();
  const isSensitive = config.sensitive;
  const [touched, setTouched] = useState(false);
  const shouldHideSensitiveFields =
    appConfig?.KEEP_HIDE_SENSITIVE_FIELDS ?? false;

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setTouched(true);
    onChange(e);
  }

  return (
    <>
      <FieldLabel id={id} config={config} />
      <TextInput
        type={isSensitive ? "password" : "text"}
        id={id}
        name={id}
        value={
          isSensitive && shouldHideSensitiveFields && !touched
            ? ""
            : value?.toString() ?? ""
        }
        onChange={handleChange}
        autoComplete="off"
        error={Boolean(error)}
        errorMessage={error}
        placeholder={
          isSensitive && shouldHideSensitiveFields && value && !touched
            ? ""
            : config.placeholder ?? `Enter ${id}`
        }
        disabled={disabled}
        title={title ?? ""}
      />
    </>
  );
}

export function SelectField({
  id,
  config,
  value,
  error,
  disabled,
  onChange,
}: {
  id: string;
  config: ProviderAuthConfig;
  value: ProviderFormValue;
  error?: string;
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <>
      <FieldLabel id={id} config={config} />
      <Select
        name={id}
        value={value?.toString() ?? config.default?.toString() ?? ""}
        onValueChange={onChange}
        disabled={disabled}
      >
        <SelectTrigger hasError={Boolean(error)}>
          <SelectValue placeholder={config.placeholder || `Select ${id}`} />
        </SelectTrigger>
        <SelectContent>
          {config.options?.map((option) => (
            <SelectItem key={option} value={option.toString()}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </>
  );
}

export function FileField({
  id,
  config,
  disabled,
  error,
  onChange,
}: {
  id: string;
  config: ProviderAuthConfig;
  disabled: boolean;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const [selected, setSelected] = useState<string>();
  const ref = useRef<HTMLInputElement>(null);

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    if (ref.current) ref.current.click();
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files[0]) {
      setSelected(e.target.files[0].name);
    }
    onChange(e);
  }

  return (
    <>
      <FieldLabel id={id} config={config} />
      <Button
        type="button"
        size="md"
        disabled={disabled}
        onClick={handleClick}
      >
        <ArrowDownOnSquareIcon className="size-5 mr-2" aria-hidden="true" />
        {selected ? `File Chosen: ${selected}` : `Upload a ${id}`}
      </Button>
      <input
        type="file"
        ref={ref}
        id={id}
        name={id}
        accept={config.file_type}
        style={{ display: "none" }}
        onChange={handleChange}
        disabled={disabled}
      />
      {error && error?.length > 0 && (
        <p className="text-sm text-red-500 mt-1">{error}</p>
      )}
    </>
  );
}

export function KVForm({
  id,
  config,
  value,
  error,
  disabled,
  onAdd,
  onChange,
}: {
  id: string;
  config: ProviderAuthConfig;
  value: ProviderFormValue;
  error?: string;
  disabled: boolean;
  onAdd: (data: ProviderFormKVData) => void;
  onChange: (value: ProviderFormKVData) => void;
}) {
  function handleAdd() {
    const newData = Array.isArray(value)
      ? [...value, { key: "", value: "" }]
      : [{ key: "", value: "" }];
    onAdd(newData);
  }

  return (
    <div>
      <div className="flex items-center mb-2">
        <FieldLabel id={id} config={config} />
        <Button
          type="button"
          className="ml-2"
          variant="secondary"
          size="xs"
          onClick={handleAdd}
          disabled={disabled}
        >
          <PlusIcon className="size-4 mr-1" />
          Add Entry
        </Button>
      </div>
      {Array.isArray(value) && <KVInput data={value} onChange={onChange} />}
      {error && error?.length > 0 && (
        <p className="text-sm text-red-500 mt-1">{error}</p>
      )}
    </div>
  );
}

export const KVInput = ({
  data,
  onChange,
}: {
  data: ProviderFormKVData;
  onChange: (entries: ProviderFormKVData) => void;
}) => {
  const handleEntryChange = (index: number, name: string, value: string) => {
    const newEntries = data.map((entry, i) =>
      i === index ? { ...entry, [name]: value } : entry
    );
    onChange(newEntries);
  };

  const removeEntry = (index: number) => {
    const newEntries = data.filter((_, i) => i !== index);
    onChange(newEntries);
  };

  return (
    <div>
      {data.map((entry, index) => (
        <div key={index} className="flex items-center mb-2">
          <TextInput
            value={entry.key}
            onChange={(e) => handleEntryChange(index, "key", e.target.value)}
            placeholder="Key"
            className="mr-2"
          />
          <TextInput
            value={entry.value}
            onChange={(e) => handleEntryChange(index, "value", e.target.value)}
            placeholder="Value"
            className="mr-2"
          />
          <Button
            type="button"
            variant="secondary"
            size="xs"
            onClick={() => removeEntry(index)}
          >
            <TrashIcon className="size-4" />
          </Button>
        </div>
      ))}
    </div>
  );
};

export function SwitchInput({
  id,
  config,
  value,
  disabled,
  onChange,
}: {
  id: string;
  config: ProviderAuthConfig;
  value: ProviderFormValue;
  disabled?: boolean;
  onChange: (value: boolean) => void;
}) {
  if (typeof value !== "boolean") return null;

  return (
    <div className="flex justify-between">
      <FieldLabel id={id} config={config} />
      <Switch checked={value} disabled={disabled} onCheckedChange={onChange} />
    </div>
  );
}

export function FieldLabel({
  id,
  config,
}: {
  id: string;
  config: ProviderAuthConfig;
}) {
  return (
    <label htmlFor={id} className="flex items-center mb-1">
      <p className="text-sm text-gray-500 dark:text-gray-500 capitalize">
        {config.description}
        {config.required === true && <span className="text-red-400">*</span>}
      </p>
      {config.hint && (
        <QuestionMarkCircleIcon
          className="size-5 text-gray-500"
          title={config.hint}
        />
      )}
    </label>
  );
}
