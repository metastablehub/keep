// Tremor Raw Accordion [v0.0.1]

import * as AccordionPrimitives from "@radix-ui/react-accordion";
import { RiArrowDownSLine } from "@remixicon/react";
import React from "react";

import { cx, focusRing } from "@/shared/lib/utils";

const Accordion = AccordionPrimitives.Root;
Accordion.displayName = "Accordion";

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitives.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitives.Item>
>(({ className, ...props }, forwardedRef) => (
  <AccordionPrimitives.Item
    ref={forwardedRef}
    className={cx("overflow-hidden border-b border-gray-200 dark:border-gray-800", className)}
    tremor-id="tremor-raw"
    {...props}
  />
));
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitives.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitives.Trigger>
>(({ className, children, ...props }, forwardedRef) => (
  <AccordionPrimitives.Header className="flex">
    <AccordionPrimitives.Trigger
      ref={forwardedRef}
      className={cx(
        // base
        "group flex flex-1 cursor-pointer items-center justify-between py-4 text-left text-sm font-medium leading-none",
        // text color
        "text-gray-900 dark:text-gray-50",
        // disabled
        "data-[disabled]:cursor-default data-[disabled]:text-gray-400 dark:data-[disabled]:text-gray-600",
        focusRing,
        className
      )}
      {...props}
    >
      {children}
      <RiArrowDownSLine
        className={cx(
          // base
          "size-5 shrink-0 transition-transform duration-150 ease-[cubic-bezier(0.87,0,0.13,1)]",
          // open
          "group-data-[state=open]:rotate-180",
          // text color
          "text-gray-400 dark:text-gray-600"
        )}
        aria-hidden="true"
      />
    </AccordionPrimitives.Trigger>
  </AccordionPrimitives.Header>
));
AccordionTrigger.displayName = "AccordionTrigger";

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitives.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitives.Content>
>(({ className, children, ...props }, forwardedRef) => (
  <AccordionPrimitives.Content
    ref={forwardedRef}
    className={cx(
      "data-[state=closed]:animate-accordionClose data-[state=open]:animate-accordionOpen overflow-hidden",
      className
    )}
    {...props}
  >
    <div className={cx("pb-4 pt-0 text-sm text-gray-700 dark:text-gray-300")}>
      {children}
    </div>
  </AccordionPrimitives.Content>
));
AccordionContent.displayName = "AccordionContent";

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
