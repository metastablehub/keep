"use client";

import { LinkWithIcon } from "components/LinkWithIcon";
import { Mapping, Rules, Workflows, ExportIcon } from "components/icons";
import { Session } from "next-auth";
import { TbTopologyRing } from "react-icons/tb";
import { FaVolumeMute } from "react-icons/fa";
import { IoMdGitMerge } from "react-icons/io";
import { useTopology } from "@/app/(keep)/topology/model/useTopology";
import { AILink } from "./AILink";
import { useConfig } from "@/utils/hooks/useConfig";
import { useTenantConfiguration } from "@/utils/hooks/useTenantConfiguration";
import { ReactNode } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

type NoiseReductionLinksProps = { session: Session | null };

type TogglableLinkProps = {
  disabledConfigKey: string;
  children: ReactNode;
};

const TogglableLink = ({ children, disabledConfigKey }: TogglableLinkProps) => {
  const { data: tenantConfig, isLoading } = useTenantConfiguration();
  const { data: envConfig } = useConfig();

  if (isLoading || !tenantConfig) {
    return (
      <div className="flex gap-2 items-center h-8 pl-3">
        <Skeleton className="min-h-5 min-w-5" />
        <Skeleton
          className="min-h-5 min-w-24"
          containerClassName="min-h-5 min-w-24"
        />
      </div>
    );
  }

  if (
    !tenantConfig?.[disabledConfigKey] &&
    !(envConfig as any)?.[disabledConfigKey]
  ) {
    return <>{children}</>;
  }
};

export const NoiseReductionLinks = ({ session }: NoiseReductionLinksProps) => {
  const isNOCRole = session?.userRole === "noc";
  const { topologyData } = useTopology();
  const { data: tenantConfig } = useTenantConfiguration();
  const noiseReductionKeys = {
    HIDE_NAVBAR_DEDUPLICATION: "HIDE_NAVBAR_DEDUPLICATION",
    HIDE_NAVBAR_CORRELATION: "HIDE_NAVBAR_CORRELATION",
    HIDE_NAVBAR_WORKFLOWS: "HIDE_NAVBAR_WORKFLOWS",
    HIDE_NAVBAR_SERVICE_TOPOLOGY: "HIDE_NAVBAR_SERVICE_TOPOLOGY",
    HIDE_NAVBAR_MAPPING: "HIDE_NAVBAR_MAPPING",
    HIDE_NAVBAR_EXTRACTION: "HIDE_NAVBAR_EXTRACTION",
    HIDE_NAVBAR_MAINTENANCE_WINDOW: "HIDE_NAVBAR_MAINTENANCE_WINDOW",
    HIDE_NAVBAR_AI_PLUGINS: "HIDE_NAVBAR_AI_PLUGINS",
  };

  if (isNOCRole) {
    return null;
  }

  if (!Object.values(noiseReductionKeys).some((key) => !tenantConfig?.[key])) {
    return null;
  }

  return (
    <div>
      {tenantConfig ? (
        <span className="block h-6 text-xs font-medium leading-6 text-gray-500 dark:text-gray-500">
          AI Noise Reduction
        </span>
      ) : (
        <div className="flex items-center h-7">
          <Skeleton className="min-h-5 min-w-36" />
        </div>
      )}
      <ul role="list" className="mt-1 space-y-2">
        <TogglableLink
          disabledConfigKey={noiseReductionKeys.HIDE_NAVBAR_DEDUPLICATION}
        >
          <li>
            <LinkWithIcon
              href="/deduplication"
              icon={IoMdGitMerge}
              testId="deduplication"
            >
              Deduplication
            </LinkWithIcon>
          </li>
        </TogglableLink>
        <TogglableLink
          disabledConfigKey={noiseReductionKeys.HIDE_NAVBAR_CORRELATION}
        >
          <li>
            <LinkWithIcon href="/rules" icon={Rules} testId="rules">
              Correlations
            </LinkWithIcon>
          </li>
        </TogglableLink>
        <TogglableLink
          disabledConfigKey={noiseReductionKeys.HIDE_NAVBAR_WORKFLOWS}
        >
          <li>
            <LinkWithIcon href="/workflows" icon={Workflows} testId="workflows">
              Workflows
            </LinkWithIcon>
          </li>
        </TogglableLink>
        <TogglableLink
          disabledConfigKey={noiseReductionKeys.HIDE_NAVBAR_SERVICE_TOPOLOGY}
        >
          <li>
            <LinkWithIcon
              href="/topology"
              icon={TbTopologyRing}
              isBeta={!topologyData || topologyData.length === 0}
              count={
                topologyData?.length === 0 ? undefined : topologyData?.length
              }
              testId="service-topology"
            >
              Service Topology
            </LinkWithIcon>
          </li>
        </TogglableLink>
        <TogglableLink
          disabledConfigKey={noiseReductionKeys.HIDE_NAVBAR_MAPPING}
        >
          <li>
            <LinkWithIcon href="/mapping" icon={Mapping} testId="mapping">
              Mapping
            </LinkWithIcon>
          </li>
        </TogglableLink>
        <TogglableLink
          disabledConfigKey={noiseReductionKeys.HIDE_NAVBAR_EXTRACTION}
        >
          <li>
            <LinkWithIcon
              href="/extraction"
              icon={ExportIcon}
              testId="extraction"
            >
              Extraction
            </LinkWithIcon>
          </li>
        </TogglableLink>
        <TogglableLink
          disabledConfigKey={noiseReductionKeys.HIDE_NAVBAR_MAINTENANCE_WINDOW}
        >
          <li>
            <LinkWithIcon
              href="/maintenance"
              icon={FaVolumeMute}
              testId="maintenance"
            >
              Maintenance Windows
            </LinkWithIcon>
          </li>
        </TogglableLink>
        <TogglableLink
          disabledConfigKey={noiseReductionKeys.HIDE_NAVBAR_AI_PLUGINS}
        >
          <li>
            <AILink />
          </li>
        </TogglableLink>
      </ul>
    </div>
  );
};
