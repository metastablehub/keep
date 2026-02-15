"use client";

import { useState, use } from "react";
import { Card } from "@/components/tremor-raw";
import { useEnrichmentEvents } from "@/utils/hooks/useEnrichmentEvents";
import { Link } from "@/components/ui";
import { ArrowRightIcon } from "@heroicons/react/16/solid";
import { useExtractions } from "@/utils/hooks/useExtractionRules";
import { ExecutionsTable } from "../../../../../components/table/ExecutionsTable";

interface Pagination {
  limit: number;
  offset: number;
}

export default function ExtractionExecutionsPage(props: {
  params: Promise<{ rule_id: string }>;
}) {
  const params = use(props.params);
  const [pagination, setPagination] = useState<Pagination>({
    limit: 20,
    offset: 0,
  });

  const { data: extractions } = useExtractions();
  const rule = extractions?.find((m) => m.id === parseInt(params.rule_id));

  const { executions, totalCount, isLoading } = useEnrichmentEvents({
    ruleId: params.rule_id,
    limit: pagination.limit,
    offset: pagination.offset,
    type: "extraction",
  });

  if (isLoading || !rule) {
    return null;
  }

  return (
    <div className="p-4 space-y-4">
      <div>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          <Link href="/extraction">All Rules</Link>{" "}
          <ArrowRightIcon className="size-4" />{" "}
          {rule?.name || `Rule ${params.rule_id}`}
          <ArrowRightIcon className="size-4" /> Executions
        </p>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">Extraction Rule Executions</h3>
      </div>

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
    </div>
  );
}
