// TODO: move models to entities/alerts
import { useAlerts } from "@/entities/alerts/model/useAlerts";
import { Badge, Card } from "@/components/tremor-raw";

interface AlertsCountBadgeProps {
  presetCEL: string;
  isDebouncing: boolean;
  vertical?: boolean;
  description?: string;
}

export const AlertsCountBadge: React.FC<AlertsCountBadgeProps> = ({
  presetCEL,
  isDebouncing,
  vertical = false,
  description,
}) => {
  console.log("AlertsCountBadge::presetCEL", presetCEL);
  const { useLastAlerts } = useAlerts();
  const { totalCount, isLoading: isSearching } = useLastAlerts({
    cel: presetCEL,
    limit: 20,
    offset: 0,
  });

  console.log("AlertsCountBadge::swr", totalCount);

  // Show loading state when searching or debouncing
  if (isSearching || isDebouncing) {
    return (
      <Card className="px-2 py-3">
        <div className="flex justify-center">
          <div
            className={`flex ${
              vertical ? "flex-col" : "flex-row"
            } items-center gap-2`}
          >
            <Badge size="lg" variant="warning">
              ...
            </Badge>
            <p className="text-sm text-gray-500 dark:text-gray-500">Searching...</p>
          </div>
        </div>
      </Card>
    );
  }

  // Don't show anything if there's no data
  if (!Number.isInteger(totalCount)) {
    return null;
  }

  return (
    <Card className="px-2 py-3">
      <div className="flex justify-center">
        <div
          className={`flex ${
            vertical ? "flex-col" : "flex-row"
          } items-center gap-2`}
        >
          <Badge data-testid="alerts-count-badge" size="lg" color="blue">
            {totalCount}
          </Badge>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            {totalCount === 1 ? "Alert" : "Alerts"} found
          </p>
        </div>
      </div>
      {description && (
        <p className="text-sm text-gray-500 dark:text-gray-500 text-center mt-2">{description}</p>
      )}
    </Card>
  );
};
