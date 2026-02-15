import React from "react";
import Modal from "@/components/ui/Modal";
import { Badge, Button, Card } from "@/components/tremor-raw";
/* TODO: BarChart, DonutChart - migrate to alternative chart library */
import { BarChart, DonutChart } from "@tremor/react";
import { CheckCircle2Icon } from "lucide-react";

interface ProviderHealthResultsModalProps {
  handleClose: () => void;
  isOpen: boolean;
  healthResults: any;
}

const ProviderHealthResultsModal = ({
  handleClose,
  isOpen,
  healthResults,
}: ProviderHealthResultsModalProps) => {
  const handleModalClose = () => {
    handleClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleModalClose}
      title="Health Results"
      className="w-[50%] max-w-full"
    >
      <div className="relative bg-white p-6 rounded-lg">
        <div className="grid grid-cols-2 cols-2 gap-4">
          <Card className="text-center flex flex-col justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">Spammy Alerts</h3>
            {healthResults?.spammy?.length ? (
              <>
                <BarChart
                  className="mx-auto"
                  data={healthResults.spammy}
                  categories={["value"]}
                  index={"date"}
                  xAxisLabel={"Timestamp"}
                  showXAxis={false}
                  colors={["red"]}
                  showAnimation={true}
                  showLegend={false}
                  showGridLines={true}
                />
                Sorry to say, but looks like your alerts are spammy
              </>
            ) : (
              <>
                <div className="flex justify-center pt-4 pb-2">
                  <CheckCircle2Icon className="size-5 text-green-500" />
                </div>
                <p className="text-gray-500 dark:text-gray-400">Everything is ok</p>
              </>
            )}
          </Card>
          <Card className="text-center flex flex-col justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">Rules Quality</h3>
            {healthResults?.rules?.unused ? (
              <>
                <DonutChart
                  data={[
                    { name: "used", value: healthResults.rules.used },
                    { name: "unused", value: healthResults.rules.unused },
                  ]}
                  showAnimation={true}
                  showLabel={false}
                  colors={["green", "red"]}
                />
                <p className="text-gray-500 dark:text-gray-400">
                  {healthResults?.rules.unused} of your{" "}
                  {healthResults.rules.used + healthResults.rules.unused} alert
                  rules are not in use
                </p>
              </>
            ) : (
              <>
                <div className="flex justify-center pt-4 pb-2">
                  <CheckCircle2Icon className="size-5 text-green-500" />
                </div>
                <p className="text-gray-500 dark:text-gray-400">Everything is ok</p>
              </>
            )}
          </Card>
          <Card className="text-center flex flex-col justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">Actionable</h3>
            <div className="flex justify-center pt-4 pb-2">
              <CheckCircle2Icon className="size-5 text-green-500" />
            </div>
            <p className="text-gray-500 dark:text-gray-400">Everything is ok</p>
          </Card>

          <Card className="text-center flex flex-col justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">Topology coverage</h3>
            {healthResults?.topology?.uncovered.length ? (
              <>
                <DonutChart
                  data={[
                    {
                      name: "covered",
                      value: healthResults.topology.covered.length,
                    },
                    {
                      name: "uncovered",
                      value: healthResults.topology.uncovered.length,
                    },
                  ]}
                  showAnimation={true}
                  showLabel={false}
                  colors={["green", "red"]}
                />
                <p className="text-gray-500 dark:text-gray-400">
                  Not of your services are covered. Alerts are missing for:
                  {healthResults?.topology?.uncovered.map((service: any) => {
                    return (
                      <Badge key={service.service} className="mr-1">
                        {service.display_name
                          ? service.display_name
                          : service.service}
                      </Badge>
                    );
                  })}
                </p>
              </>
            ) : (
              <>
                <div className="flex justify-center pt-4 pb-2">
                  <CheckCircle2Icon className="size-5 text-green-500" />
                </div>
                <p className="text-gray-500 dark:text-gray-400">Everything is ok</p>
              </>
            )}
          </Card>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50 text-center pt-10 pb-5">
          Want to improve your observability?
        </h3>
        <Button
          size="lg"
          variant="primary"
          className="w-full"
          onClick={() => window.open(`https://platform.keephq.dev/providers`)}
        >
          Sign up to Keep
        </Button>
      </div>
    </Modal>
  );
};

export default ProviderHealthResultsModal;
