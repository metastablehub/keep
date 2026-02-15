import React from "react";
import {
  useForm,
  Controller,
  SubmitHandler,
  FieldValues,
} from "react-hook-form";
import { Button } from "@/components/tremor-raw";
import { TextInput } from "@/components/ui/TextInput";
import { Tooltip } from "@/shared/ui";
import { InfoCircledIcon } from "@radix-ui/react-icons";
import { Role } from "@/app/(keep)/settings/models";
import Modal from "@/components/ui/Modal";
import { useApi } from "@/shared/lib/hooks/useApi";
import { KeepApiError } from "@/shared/api";
import { ApiKey } from "@/app/(keep)/settings/auth/types";
import { Select } from "@/shared/ui";
interface CreateApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  setApiKeys: React.Dispatch<React.SetStateAction<ApiKey[]>>;
  roles: Role[];
}

export default function CreateApiKeyModal({
  isOpen,
  onClose,
  setApiKeys,
  roles,
}: CreateApiKeyModalProps) {
  const {
    handleSubmit,
    control,
    setError,
    clearErrors,
    reset,
    formState: { errors },
  } = useForm();

  const api = useApi();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const newApiKey = await api.post("/settings/apikey", data);

      setApiKeys((prevApiKeys: ApiKey[]) => [...prevApiKeys, newApiKey]);
      handleClose();
    } catch (error) {
      if (error instanceof KeepApiError) {
        setError("apiError", {
          type: "manual",
          message: error.message || "Failed to create API Key",
        });
      } else {
        setError("apiError", {
          type: "manual",
          message: "Unexpected error occurred",
        });
      }
    }
  };

  const handleClose = () => {
    clearErrors("apiError");
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create API Key">
      <form
        onSubmit={(e) => {
          clearErrors();
          handleSubmit(onSubmit)(e);
        }}
      >
        {/* Email/Username Field */}
        {
          <div className="mt-4">
            <p className="text-gray-500 dark:text-gray-400">Name</p>
            <Controller
              name="name"
              control={control}
              rules={{ required: "Name is required" }}
              render={({ field }) => (
                <TextInput
                  {...field}
                  error={!!errors.username}
                  errorMessage={
                    errors.username &&
                    typeof errors.username.message === "string"
                      ? errors.username.message
                      : undefined
                  }
                />
              )}
            />
          </div>
        }

        {/* Role Field */}
        <div className="mt-4">
          <p className="text-gray-500 dark:text-gray-400">Role</p>
          <Controller
            name="role"
            control={control}
            rules={{ required: "Role is required" }}
            render={({ field }) => (
              <Select
                {...field}
                onChange={(selectedOption) =>
                  field.onChange(selectedOption?.name)
                }
                value={roles.find((role) => role.id === field.value)}
                options={roles}
                getOptionLabel={(role) => role.name}
                formatOptionLabel={(option) => (
                  <div className="flex items-center">
                    {option.name}
                    {option.description && (
                      <Tooltip content={option.description}>
                        <InfoCircledIcon className="size-4" />
                      </Tooltip>
                    )}
                  </div>
                )}
                getOptionValue={(role) => role.id}
                placeholder="Select a role"
              />
            )}
          />
          {errors.role && (
            <div className="text-sm text-rose-500 mt-1">
              {errors.role.message?.toString()}
            </div>
          )}
        </div>

        {/* Display API Error */}
        {errors.apiError && typeof errors.apiError.message === "string" && (
          <div className="text-red-500 mt-2">{errors.apiError.message}</div>
        )}

        {/* Submit and Cancel Buttons */}
        <div className="mt-6 flex gap-2">
          <Button type="submit">
            Create API Key{" "}
          </Button>
          <Button
            onClick={handleClose}
            variant="secondary"
            className="border border-gray-300 dark:border-gray-700 text-blue-500"
          >
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
}
