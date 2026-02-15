import { Fragment, useState } from "react";
import { AlertDto, AlertKnownKeys } from "@/entities/alerts/model";
import { AlertTable } from "@/widgets/alerts-table/ui/alert-table";
import { useAlertTableCols } from "@/widgets/alerts-table/lib/alert-table-utils";
import { Button, Divider } from "@/components/tremor-raw";
import AlertHistoryCharts from "./alert-history-charts";
import { useAlerts } from "@/entities/alerts/model/useAlerts";
import { useRouter, useSearchParams } from "next/navigation";
import { toDateObjectWithFallback } from "@/utils/helpers";
import Image from "next/image";
import Modal from "@/components/ui/Modal";
import { AlertNoteModal } from "@/features/alerts/alert-note";

interface AlertHistoryPanelProps {
  alertsHistoryWithDate: (Omit<AlertDto, "lastReceived"> & {
    lastReceived: Date;
  })[];
  presetName: string;
}

const AlertHistoryPanel = ({
  alertsHistoryWithDate,
  presetName,
}: AlertHistoryPanelProps) => {
  const router = useRouter();
  const [noteModalAlert, setNoteModalAlert] = useState<AlertDto | null>(null);

  const additionalColsToGenerate = [
    ...new Set(
      alertsHistoryWithDate.flatMap((alert) => {
        const keys = Object.keys(alert).filter(
          (key) => !AlertKnownKeys.includes(key)
        );
        return keys.flatMap((key) => {
          if (
            typeof alert[key as keyof AlertDto] === "object" &&
            alert[key as keyof AlertDto] !== null
          ) {
            return Object.keys(alert[key as keyof AlertDto] as object).map(
              (subKey) => `${key}.${subKey}`
            );
          }
          return key;
        });
      })
    ),
  ];

  const alertTableColumns = useAlertTableCols({
    additionalColsToGenerate: additionalColsToGenerate,
    setNoteModalAlert: setNoteModalAlert,
    presetName: alertsHistoryWithDate.at(0)?.fingerprint ?? "",
  });

  const sortedHistoryAlert = alertsHistoryWithDate.map((alert) =>
    alert.lastReceived.getTime()
  );

  const maxLastReceived = new Date(Math.max(...sortedHistoryAlert));
  const minLastReceived = new Date(Math.min(...sortedHistoryAlert));

  if (alertsHistoryWithDate.length === 0) {
    return (
      <div className="flex justify-center">
        <Image
          className="animate-bounce"
          src="/keep.svg"
          alt="loading"
          width={200}
          height={200}
        />
      </div>
    );
  }

  return (
    <Fragment>
      <div className="flex items-center justify-between">
        <div className="w-11/12">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50 truncate">
            History of: {alertsHistoryWithDate.at(0)?.name}
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Showing: {alertsHistoryWithDate.length} alerts (1000 maximum)
          </p>
          <p className="text-gray-500 dark:text-gray-400">First Occurence: {minLastReceived.toString()}</p>
          <p className="text-gray-500 dark:text-gray-400">Last Occurence: {maxLastReceived.toString()}</p>
        </div>
        <Button
          variant="secondary"
          onClick={() => router.replace(`/alerts/${presetName.toLowerCase()}`)}
        >
          Close
        </Button>
      </div>
      <Divider />
      {alertsHistoryWithDate.length && (
        <AlertHistoryCharts
          maxLastReceived={maxLastReceived}
          minLastReceived={minLastReceived}
          alerts={alertsHistoryWithDate}
        />
      )}
      <Divider />
      <AlertTable
        alerts={alertsHistoryWithDate}
        columns={alertTableColumns}
        isMenuColDisplayed={false}
        isRefreshAllowed={false}
        presetName="alert-history"
      />
      <AlertNoteModal
        handleClose={() => setNoteModalAlert(null)}
        alert={noteModalAlert ?? null}
        readOnly={true}
      />
    </Fragment>
  );
};

interface Props {
  alerts: AlertDto[];
  presetName: string;
  onClose: () => void;
}

export function AlertHistoryModal({ alerts, presetName, onClose }: Props) {
  const searchParams = useSearchParams();
  const selectedAlert = alerts.find((alert) =>
    searchParams
      ? searchParams.get("fingerprint") === alert.fingerprint
      : undefined
  );

  const { useAlertHistory } = useAlerts();
  const { data: alertHistory = [] } = useAlertHistory(selectedAlert, {
    revalidateOnFocus: false,
  });

  const alertsHistoryWithDate = alertHistory.map((alert) => ({
    ...alert,
    lastReceived: toDateObjectWithFallback(alert.lastReceived),
  }));

  return (
    <Modal
      isOpen={selectedAlert !== undefined}
      onClose={onClose}
      className="w-full max-w-screen-2xl max-h-[710px] transform overflow-scroll ring-2 ring-gray-200 dark:ring-gray-800 bg-white
                    p-6 text-left align-middle shadow-lg transition-all rounded-xl"
    >
      <AlertHistoryPanel
        alertsHistoryWithDate={alertsHistoryWithDate}
        presetName={presetName}
      />
    </Modal>
  );
}
