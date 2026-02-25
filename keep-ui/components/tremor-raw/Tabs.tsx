// Tremor Raw Tabs [v0.0.1]

import * as TabsPrimitives from "@radix-ui/react-tabs";
import React from "react";

import { cx, focusRing } from "@/shared/lib/utils";

const Tabs = React.forwardRef<
  React.ElementRef<typeof TabsPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitives.Root>
>(({ className, ...props }, forwardedRef) => (
  <TabsPrimitives.Root
    ref={forwardedRef}
    className={cx(className)}
    {...props}
    tremor-id="tremor-raw"
  />
));
Tabs.displayName = "Tabs";

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitives.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitives.List>
>(({ className, children, ...props }, forwardedRef) => (
  <TabsPrimitives.List
    ref={forwardedRef}
    className={cx(
      // base
      "flex items-center justify-start border-b",
      // border color
      "border-border",
      className
    )}
    {...props}
  >
    {children}
  </TabsPrimitives.List>
));
TabsList.displayName = "TabsList";

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitives.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitives.Trigger>
>(({ className, children, ...props }, forwardedRef) => (
  <TabsPrimitives.Trigger
    ref={forwardedRef}
    className={cx(
      // base
      "flex items-center justify-center whitespace-nowrap border-b-2 border-transparent px-3 pb-3 text-sm font-medium transition-all",
      // text color
      "text-muted-foreground",
      // hover
      "hover:text-foreground",
      // border hover
      "hover:border-border",
      // selected
      "data-[state=active]:border-foreground data-[state=active]:text-foreground",
      // disabled
      "disabled:pointer-events-none disabled:opacity-50",
      focusRing,
      className
    )}
    {...props}
  >
    {children}
  </TabsPrimitives.Trigger>
));
TabsTrigger.displayName = "TabsTrigger";

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitives.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitives.Content>
>(({ className, ...props }, forwardedRef) => (
  <TabsPrimitives.Content
    ref={forwardedRef}
    className={cx("outline-none mt-2", focusRing, className)}
    {...props}
  />
));
TabsContent.displayName = "TabsContent";

export { Tabs, TabsContent, TabsList, TabsTrigger };
