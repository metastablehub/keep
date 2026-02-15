import { Button } from "@/components/tremor-raw";
import { Dialog } from "@headlessui/react";
import { IoMdClose } from "react-icons/io";
import { useSearchParams } from "next/navigation";

type CorrelationSidebarHeaderProps = {
  toggle: VoidFunction;
};

export const CorrelationSidebarHeader = ({
  toggle,
}: CorrelationSidebarHeaderProps) => {
  const searchParams = useSearchParams();
  const isRuleBeingEdited = searchParams ? searchParams.get("id") : null;

  return (
    <div className="flex justify-between p-4">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50 font-bold">
          {isRuleBeingEdited ? "Edit" : "Create"} correlation
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-500">Group multiple alerts into a single incident</p>
      </div>
      <div>
        <Button onClick={toggle} variant="light">
          <IoMdClose className="size-5" />
        </Button>
      </div>
    </div>
  );
};
