"use client";

import { useState, use } from "react";
import { ExecutionsTable } from "../../../../../components/table/ExecutionsTable";
import {
  Card,
  Table,
  TableHead,
  TableRow,
  TableHeaderCell,
  TableBody,
  TableCell,
} from "@/components/tremor-raw";
import { useEnrichmentEvents } from "@/utils/hooks/useEnrichmentEvents";
import { Link } from "@/components/ui";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/16/solid";
import { useMappingRule, useMappings } from "@/utils/hooks/useMappingRules";
import { Tooltip } from "@/shared/ui/Tooltip";

interface Pagination {
  limit: number;
  offset: number;
}

export default function MappingExecutionsPage(props: {
  params: Promise<{ rule_id: string }>;
}) {
  const params = use(props.params);
  const [pagination, setPagination] = useState<Pagination>({
    limit: 20,
    offset: 0,
  });
  const [isDataPreviewExpanded, setIsDataPreviewExpanded] = useState(false);

  const { data: rule } = useMappingRule(parseInt(params.rule_id));

  const { executions, totalCount, isLoading } = useEnrichmentEvents({
    ruleId: params.rule_id,
    limit: pagination.limit,
    offset: pagination.offset,
  });

  if (isLoading || !rule) {
    return null;
  }

  return (
    <div className="p-4 space-y-4">
      <div>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          <Link href="/mapping">All Rules</Link>{" "}
          <ArrowRightIcon className="size-4" />{" "}
          {rule?.name || `Rule ${params.rule_id}`}
          <ArrowRightIcon className="size-4" /> Executions
        </p>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">Mapping Rule Executions</h3>
      </div>

      <div className="space-y-4">
        <Card>
          <ExecutionsTable
            executions={{
              items: executions,
              count: totalCount,
              limit: pagination.limit,
              offset: pagination.offset,
            }}
            setPagination={setPagination}
          />
        </Card>
        {rule.type === "csv" && rule.rows && rule.rows.length > 0 && (
          <Card>
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => setIsDataPreviewExpanded(!isDataPreviewExpanded)}
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">
                Data Preview
                <Tooltip
                  content={
                    <>The data preview shows the first 20 rows of the data.</>
                  }
                  className="z-50"
                >
                  <QuestionMarkCircleIcon className="w-4 h-4 ml-1 text-gray-400" />
                </Tooltip>
              </h3>
              {isDataPreviewExpanded ? (
                <ChevronUpIcon className="size-4 text-gray-500" />
              ) : (
                <ChevronDownIcon className="size-4 text-gray-500" />
              )}
            </div>
            {isDataPreviewExpanded && (
              <div className="mt-4 max-h-96 overflow-auto">
                <Table>
                  <TableHead>
                    <TableRow>
                      {Object.keys(rule.rows[0]).map((key) => (
                        <TableHeaderCell key={key}>{key}</TableHeaderCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {rule.rows.slice(0, 20).map((row, idx) => (
                      <TableRow key={idx}>
                        {Object.values(row).map((value: any, valueIdx) => (
                          <TableCell key={valueIdx}>
                            {JSON.stringify(value)}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </Card>
        )}
      </div>
    </div>
  );
}
