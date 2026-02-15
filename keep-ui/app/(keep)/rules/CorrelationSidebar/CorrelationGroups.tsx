import QueryBuilder from "react-querybuilder";
import { RuleGroup } from "./RuleGroup";
import { Controller, useFormContext } from "react-hook-form";
import { Button } from "@/components/tremor-raw";
import { QuestionMarkCircleIcon } from "@heroicons/react/24/outline";
import { CorrelationFormType } from "./types";

export const CorrelationGroups = () => {
  const { control } = useFormContext<CorrelationFormType>();

  return (
    <div>
      <div className="flex justify-between items-center">
        <p className="text-sm font-medium text-gray-900 dark:text-gray-50 mb-2">
          Add filters
        </p>

        <Button
          className="cursor-default"
          type="button"
          title="A Rule contains one or more Correlations, each evaluating a separate alert group. Results are combined using an AND operator. For instance, to group alerts by severity 'critical' and source 'Kibana', create two alert groups: one with severity = 'critical' and another with source = 'Kibana'."
          size="xs"
          variant="light"
        >
          <QuestionMarkCircleIcon className="size-4" aria-hidden="true" />
        </Button>
      </div>
      <Controller
        control={control}
        name="query"
        render={({ field: { value, onChange } }) => (
          <QueryBuilder
            query={value}
            onQueryChange={onChange}
            addRuleToNewGroups
            controlElements={{
              ruleGroup: RuleGroup,
            }}
          />
        )}
      />
    </div>
  );
};
