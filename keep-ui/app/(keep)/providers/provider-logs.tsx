import React from "react";
import { Card, Badge, Button } from "@/components/tremor-raw";
import { useProviderLogs } from "@/utils/hooks/useProviderLogs";
import { ArrowPathIcon } from "@heroicons/react/24/outline";
import { KeepApiError } from "@/shared/api";
import { useConfig } from "@/utils/hooks/useConfig";
import { EmptyStateCard, ErrorComponent } from "@/shared/ui";
interface ProviderLogsProps {
  providerId: string;
}

const LOG_LEVEL_VARIANTS = {
  INFO: "default" as const,
  WARNING: "warning" as const,
  ERROR: "error" as const,
  DEBUG: "neutral" as const,
  CRITICAL: "error" as const,
};

const ProviderLogs: React.FC<ProviderLogsProps> = ({ providerId }) => {
  const { logs, isLoading, error, refresh } = useProviderLogs({ providerId });
  const { data: config } = useConfig();

  if (isLoading) {
    return (
      <p className="text-sm text-gray-500 dark:text-gray-500">
        Loading logs...
      </p>
    );
  }

  if (error) {
    if (error instanceof KeepApiError && error.statusCode === 404) {
      return (
        <div className="flex items-center">
          <EmptyStateCard
            title="Provider Logs Not Enabled"
            description="Provider logs need to be enabled on the backend. Please check the documentation for instructions on how to enable provider logs."
          >
            <Button
              variant="primary"
              onClick={() =>
                window.open(
                  `${config?.KEEP_DOCS_URL || "https://docs.keephq.dev"}`,
                  "_blank"
                )
              }
            >
              View Documentation
            </Button>
          </EmptyStateCard>
        </div>
      );
    }
    return (
      <div className="flex items-center">
        <ErrorComponent error={error} reset={() => refresh()} />
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-500 dark:text-gray-500">
          Provider Logs
        </p>
        <Button
          size="xs"
          variant="secondary"
          icon={ArrowPathIcon}
          onClick={() => refresh()}
        >
          Refresh
        </Button>
      </div>

      <Card className="p-4">
        <div className="space-y-2 max-h-[500px] overflow-y-auto">
          {logs.map((log) => (
            <div key={log.id} className="flex items-start space-x-2">
              <Badge
                variant={
                  LOG_LEVEL_VARIANTS[
                    log.log_level as keyof typeof LOG_LEVEL_VARIANTS
                  ] ?? "neutral"
                }
              >
                {log.log_level}
              </Badge>
              <div className="flex-1">
                <p className="text-sm text-gray-500 dark:text-gray-500">
                  {log.log_message}
                </p>
                {Object.keys(log.context).length > 0 && (
                  <pre className="mt-1 text-xs bg-gray-50 p-2 rounded">
                    {JSON.stringify(log.context, null, 2)}
                  </pre>
                )}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-500">
                {new Date(log.timestamp).toLocaleString()}
              </p>
            </div>
          ))}

          {logs.length === 0 && (
            <p className="text-sm text-gray-500 dark:text-gray-500">
              No logs found
            </p>
          )}
        </div>
      </Card>
    </div>
  );
};

export default ProviderLogs;
