import { useRef } from "react";
import { Button } from "@/components/tremor-raw";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/tremor-raw";
import { Popover } from "@headlessui/react";
import { FiSettings } from "react-icons/fi";
import { FloatingArrow, arrow, offset, useFloating } from "@floating-ui/react";
import { Table } from "@tanstack/table-core";
import { AlertDto } from "@/entities/alerts/model";
import ColumnSelection from "./ColumnSelection";
import { AlertTableThemeSelection } from "@/features/alerts/change-alert-table-theme";
import { RowStyleSelection } from "@/widgets/alerts-table/ui/RowStyleSelection";
import { ActionTraySelection } from "@/widgets/alerts-table/ui/ActionTraySelection";

interface SettingsSelectionProps {
  table: Table<AlertDto>;
  presetName: string;
  presetId?: string;
}

export default function SettingsSelection({
  table,
  presetName,
  presetId,
}: SettingsSelectionProps) {
  const arrowRef = useRef(null);
  const { refs, floatingStyles, context } = useFloating({
    strategy: "fixed",
    placement: "bottom-end",
    middleware: [
      offset({ mainAxis: 10 }),
      arrow({
        element: arrowRef,
      }),
    ],
  });

  return (
    <Popover as="div" className="flex items-center">
      {({ close }) => (
        <>
          <Popover.Button
            variant="light"
            as={Button}
            icon={FiSettings}
            ref={refs.setReference}
            data-testid="settings-button"
            aria-label="Settings"
          />
          <Popover.Overlay className="fixed inset-0 bg-black opacity-30 z-20" />
          <Popover.Panel
            className="bg-white z-30 p-4 rounded-sm w-[400px]"
            ref={refs.setFloating}
            data-testid="settings-panel"
            style={{
              ...floatingStyles,
              maxHeight: "80vh", // Limit height to 80% of viewport height
              overflowY: "auto", // Add scroll when content exceeds max height
            }}
          >
            <FloatingArrow
              className="fill-white [&>path:last-of-type]:stroke-white"
              ref={arrowRef}
              context={context}
            />
            <div
              className="flex flex-col"
              style={{ maxHeight: "calc(80vh - 40px)" }}
            >
              <Tabs defaultValue="columns" className="flex flex-col flex-1">
                <TabsList className="mb-4">
                  <TabsTrigger value="columns" data-testid="tab-columns">Columns</TabsTrigger>
                  <TabsTrigger value="theme" data-testid="tab-theme">Theme</TabsTrigger>
                  <TabsTrigger value="row-style" data-testid="tab-row-style">Row Style</TabsTrigger>
                  <TabsTrigger value="action-tray" data-testid="tab-action-tray">Action Tray</TabsTrigger>
                </TabsList>
                <div className="flex-1 overflow-hidden">
                  <TabsContent value="columns" className="h-full mt-0" data-testid="panel-columns">
                    <ColumnSelection
                      table={table}
                      presetName={presetName}
                      presetId={presetId}
                      onClose={close}
                    />
                  </TabsContent>
                  <TabsContent value="theme" className="h-full mt-0" data-testid="panel-theme">
                    <AlertTableThemeSelection onClose={close} />
                  </TabsContent>
                  <TabsContent value="row-style" className="h-full mt-0" data-testid="panel-row-style">
                    <RowStyleSelection onClose={close} />
                  </TabsContent>
                  <TabsContent value="action-tray" className="h-full mt-0" data-testid="panel-action-tray">
                    <ActionTraySelection onClose={close} />
                  </TabsContent>
                </div>
              </Tabs>
            </div>
          </Popover.Panel>
        </>
      )}
    </Popover>
  );
}
