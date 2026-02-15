import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/tremor-raw";
import { AlertDto, AlertKnownKeys } from "@/entities/alerts/model";

const getExtraPayloadNoKnownKeys = (alert: AlertDto) => {
  const extraPayload = Object.entries(alert).filter(
    ([key]) => !AlertKnownKeys.includes(key)
  );

  return {
    extraPayload: Object.fromEntries(extraPayload),
    extraPayloadLength: extraPayload.length,
  };
};

interface Props {
  alert: AlertDto;
  isToggled: boolean;
  setIsToggled: (newValue: boolean) => void;
}

export default function AlertExtraPayload({
  alert,
  isToggled = false,
  setIsToggled,
}: Props) {
  const { extraPayload, extraPayloadLength } =
    getExtraPayloadNoKnownKeys(alert);

  if (extraPayloadLength === 0) {
    return null;
  }

  return (
    <Accordion
      type="single"
      collapsible
      value={isToggled ? "extra-payload" : ""}
      onValueChange={(v) => setIsToggled(v === "extra-payload")}
    >
      <AccordionItem value="extra-payload">
        <AccordionTrigger className="p-1">
          Extra Payload
        </AccordionTrigger>
        <AccordionContent>
          <pre className="overflow-auto">
            {JSON.stringify(extraPayload, null, 2)}
          </pre>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
