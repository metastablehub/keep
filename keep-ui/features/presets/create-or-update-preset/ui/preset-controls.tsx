import { Tooltip } from "@/shared/ui";
import { InformationCircleIcon } from "@heroicons/react/24/outline";
import { Switch } from "@/components/tremor-raw";

interface PresetControlsProps {
  isPrivate: boolean;
  setIsPrivate: (value: boolean) => void;
  isNoisy: boolean;
  setIsNoisy: (value: boolean) => void;
  counterShowsFiringOnly: boolean;
  setCounterShowsFiringOnly: (value: boolean) => void;
}

export const PresetControls: React.FC<PresetControlsProps> = ({
  isPrivate,
  setIsPrivate,
  isNoisy,
  setIsNoisy,
  counterShowsFiringOnly,
  setCounterShowsFiringOnly,
}) => {
  return (
    <div className="mt-4">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Switch
            id="private"
            checked={isPrivate}
            onCheckedChange={() => setIsPrivate(!isPrivate)}
          />
          <label htmlFor="private" className="text-sm text-gray-500">
            <span>Private</span>
          </label>
          <Tooltip
            content={<>Private presets are only visible to you</>}
            className="z-60"
          >
            <InformationCircleIcon className="w-4 h-4" />
          </Tooltip>
        </div>

        <div className="flex items-center gap-2">
          <Switch
            data-testid="is-noisy-switch"
            id="noisy"
            checked={isNoisy}
            onCheckedChange={() => setIsNoisy(!isNoisy)}
          />
          <label htmlFor="noisy" className="text-sm text-gray-500">
            <span>Noisy</span>
          </label>
          <Tooltip
            content={
              <>Noisy presets will trigger sound for every matching event</>
            }
            className="z-60"
          >
            <InformationCircleIcon className="w-4 h-4" />
          </Tooltip>
        </div>
        <div className="flex items-center gap-2">
          <Switch
            data-testid="counter-shows-firing-only-switch"
            id="counterShowsFiringOnly"
            checked={counterShowsFiringOnly}
            onCheckedChange={() => setCounterShowsFiringOnly(!counterShowsFiringOnly)}
          />
          <label
            htmlFor="counterShowsFiringOnly"
            className="text-sm text-gray-500"
          >
            <span className="text-sm text-gray-500 dark:text-gray-500">Firing alerts counter mode</span>
          </label>
          <Tooltip
            content={
              <>
                Indicates whether the counter in the navbar shows only firing
                alerts or all matching alerts for this preset
              </>
            }
            className="z-60"
          >
            <InformationCircleIcon className="w-4 h-4" />
          </Tooltip>
        </div>
      </div>
    </div>
  );
};
