import { Severity } from "@/entities/alerts/model";
import {
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
} from "@heroicons/react/20/solid";
import { capitalize } from "@/utils/helpers";

interface Props {
  severity: Severity | undefined;
}

export function AlertSeverity({ severity }: Props) {
  let Icon: typeof ExclamationCircleIcon;
  let severityText: string;
  switch (severity) {
    case "critical":
      Icon = ExclamationCircleIcon;
      severityText = Severity.Critical.toString();
      break;
    case "high":
      Icon = ExclamationCircleIcon;
      severityText = Severity.High.toString();
      break;
    case "error":
      Icon = ExclamationTriangleIcon;
      severityText = Severity.High.toString();
      break;
    case "warning":
      Icon = ExclamationTriangleIcon;
      severityText = Severity.Warning.toString();
      break;
    case "low":
      Icon = InformationCircleIcon;
      severityText = Severity.Low.toString();
      break;
    default:
      Icon = InformationCircleIcon;
      severityText = Severity.Info.toString();
      break;
  }

  return (
    <Icon
      title={capitalize(severityText)}
      className="size-5 !p-0"
    />
  );
}
