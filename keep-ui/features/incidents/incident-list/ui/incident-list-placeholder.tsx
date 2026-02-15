import { Fragment } from "react";
import { Button } from "@/components/tremor-raw";

interface Props {
  setIsFormOpen: (value: boolean) => void;
}

export const IncidentListPlaceholder = ({ setIsFormOpen }: Props) => {
  const onCreateButtonClick = () => {
    setIsFormOpen(true);
  };

  return (
    <Fragment>
      <div className="flex flex-col items-center justify-center gap-y-8 h-full">
        <div className="text-center space-y-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50 text-2xl">No Incidents Yet</h3>
          <p className="text-gray-500 dark:text-gray-400 text-gray-400">
            Create incidents manually to enable AI detection
          </p>
        </div>
        <Button
          className="mb-10"
          onClick={() => onCreateButtonClick()}
        >
          Create Incident
        </Button>
      </div>
    </Fragment>
  );
};
