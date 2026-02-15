"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/tremor-raw";
import { TopologyMap } from "./ui/map";
import { ApplicationsList } from "./ui/applications/applications-list";
import React, { useContext, useEffect, useState } from "react";
import { TopologySearchContext } from "./TopologySearchContext";
import { TopologyApplication, TopologyService } from "./model";
import { ArrowPathIcon } from "@heroicons/react/24/outline";
import { useApi } from "@/shared/lib/hooks/useApi";
import { pullTopology } from "./api";
import { toast } from "react-toastify";

export function TopologyPageClient({
  applications,
  topologyServices,
}: {
  applications?: TopologyApplication[];
  topologyServices?: TopologyService[];
}) {
  const [tabIndex, setTabIndex] = useState(0);
  const { selectedObjectId } = useContext(TopologySearchContext);
  const api = useApi();

  const handlePullTopology = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await pullTopology(api);
      toast.success("Topology pull initiated");
    } catch (error) {
      toast.error("Failed to pull topology");
      console.error("Failed to pull topology:", error);
    }
  };

  useEffect(() => {
    if (!selectedObjectId) {
      return;
    }
    setTabIndex(0);
  }, [selectedObjectId]);

  return (
    <Tabs
      id="topology-tabs"
      className="flex flex-col"
      value={String(tabIndex)}
      onValueChange={(v) => setTabIndex(Number(v))}
    >
      <TabsList className="mb-2">
        <TabsTrigger value="0" className="items-center">
          Topology Map
        </TabsTrigger>
        <TabsTrigger value="1" className="items-center">
          Applications
        </TabsTrigger>
        <TabsTrigger
          value="2"
          className="items-center flex gap-2"
          onClick={handlePullTopology}
        >
          <ArrowPathIcon className="size-5" />
          Pull from providers
        </TabsTrigger>
      </TabsList>
      <TabsContent value="0" className="flex-1 flex flex-col mt-0 h-[calc(100vh-10rem)]">
          <TopologyMap
            standalone
            topologyApplications={applications}
            topologyServices={topologyServices}
            isVisible={tabIndex === 0}
          />
        </TabsContent>
        <TabsContent value="1" className="flex-1 mt-0">
          <ApplicationsList applications={applications} />
        </TabsContent>
      </Tabs>
  );
}
