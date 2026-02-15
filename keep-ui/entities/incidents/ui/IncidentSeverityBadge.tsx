import { Badge, type BadgeProps } from "@/components/tremor-raw";
import { IncidentDto } from "@/entities/incidents/model";

import { capitalize } from "@/utils/helpers";
import { getIncidentSeverityIconAndColor } from "@/entities/incidents/lib/utils";

const colorToVariant: Record<string, BadgeProps["variant"]> = {
  orange: "warning",
  red: "error",
  green: "success",
  gray: "neutral",
  blue: "default",
  yellow: "warning",
};

interface Props {
  severity: IncidentDto["severity"];
  size?: BadgeProps["size"];
}

export function IncidentSeverityBadge({ severity, size = "xs" }: Props) {
  const { icon: Icon, color } = getIncidentSeverityIconAndColor(severity);
  const variant = colorToVariant[color] ?? "default";

  return (
    <Badge variant={variant} className="capitalize" size={size}>
      <Icon className="size-4" />
      {capitalize(severity)}
    </Badge>
  );
}
