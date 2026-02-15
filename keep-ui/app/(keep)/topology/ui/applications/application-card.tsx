import { TopologyApplication } from "@/app/(keep)/topology/model";
import { Card } from "@/components/tremor-raw";

export function ApplicationCard({
  application,
  actionButtons,
}: {
  actionButtons: React.ReactNode;
  application: TopologyApplication;
}) {
  return (
    <Card className="flex flex-col">
      <div className="flex justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">{application.name}</h3>
          <p className="text-gray-500 dark:text-gray-400">{application.description}</p>
          <div>
            Services:{" "}
            {application.services.map((service) => service.name).join(", ")}
          </div>
        </div>
        <div>{actionButtons}</div>
      </div>
    </Card>
  );
}
