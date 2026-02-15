import { Button } from "@/components/tremor-raw";
import { useSearchParams } from "next/navigation";
import { useFormContext } from "react-hook-form";
import { CorrelationFormType } from "./types";

type CorrelationSubmissionProps = {
  toggle: VoidFunction;
  timeframeInSeconds: number;
};

export const CorrelationSubmission = ({
  toggle,
  timeframeInSeconds,
}: CorrelationSubmissionProps) => {
  const {
    formState: { isValid },
  } = useFormContext<CorrelationFormType>();

  const exceeds90Days = Math.floor(timeframeInSeconds / 86400) >= 90;

  const searchParams = useSearchParams();
  const isRuleBeingEdited = searchParams ? searchParams.get("id") : null;

  return (
    <div className="xl:col-span-2 flex justify-between items-end">
      <div className="flex items-center gap-x-4">
        <Button type="button" variant="light" onClick={toggle}>
          Cancel
        </Button>
        <Button disabled={!isValid || exceeds90Days}>
          {isRuleBeingEdited ? "Save correlation" : "Create correlation"}
        </Button>
      </div>
    </div>
  );
};
