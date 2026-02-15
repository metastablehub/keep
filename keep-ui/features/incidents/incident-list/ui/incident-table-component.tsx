import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from "@/components/tremor-raw";
import clsx from "clsx";
import { flexRender, Header, Table as ReactTable } from "@tanstack/react-table";
import React, { ReactNode } from "react";
import { IncidentDto } from "@/entities/incidents/model";
import { FaArrowDown, FaArrowRight, FaArrowUp } from "react-icons/fa";
import { getCommonPinningStylesAndClassNames } from "@/shared/ui";

interface Props {
  table: ReactTable<IncidentDto>;
}

interface SortableHeaderCellProps {
  header: Header<IncidentDto, unknown>;
  children: ReactNode;
  className?: string;
}

const SortableHeaderCell = ({
  header,
  children,
  className,
}: SortableHeaderCellProps) => {
  const { column } = header;
  const { style, className: commonClassName } =
    getCommonPinningStylesAndClassNames(column);

  return (
    <TableHeaderCell
      className={clsx(
        "relative bg-white dark:bg-gray-950 group",
        commonClassName,
        className
      )}
      style={style}
    >
      <div className="flex items-center">
        {children} {/* Column name or text */}
        {column.getCanSort() && (
          <>
            {/* Custom styled vertical line separator */}
            <div className="w-px h-5 mx-2 bg-gray-400"></div>
            {(() => {
                const SortIcon = column.getIsSorted()
                  ? column.getIsSorted() === "asc"
                    ? FaArrowDown
                    : FaArrowUp
                  : FaArrowRight;
                return (
                  <SortIcon
                    data-testid={"sort-direction-" + column.id}
                    className="size-5 cursor-pointer"
                    title={
                      column.getNextSortingOrder() === "asc"
                        ? "Sort ascending"
                        : column.getNextSortingOrder() === "desc"
                          ? "Sort descending"
                          : "Clear sort"
                    }
                    onClick={(event) => {
                      event.stopPropagation();
                      const toggleSorting = header.column.getToggleSortingHandler();
                      if (toggleSorting) toggleSorting(event);
                    }}
                  />
                );
              })()}
          </>
        )}
      </div>
    </TableHeaderCell>
  );
};

export const IncidentTableComponent = (props: Props) => {
  const { table } = props;

  return (
    <Table data-testid="incidents-table">
      <TableHead>
        {table.getHeaderGroups().map((headerGroup, index) => (
          <TableRow
            className="border-b border-gray-200 dark:border-gray-800"
            key={`${headerGroup.id}-${index}`}
          >
            {headerGroup.headers.map((header, index) => {
              return (
                <SortableHeaderCell
                  header={header}
                  key={`${header.id}-${index}`}
                  className={header.column.columnDef.meta?.tdClassName}
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </SortableHeaderCell>
              );
            })}
          </TableRow>
        ))}
      </TableHead>
      <TableBody>
        {table.getRowModel().rows.map((row) => (
          <TableRow
            key={row.id}
            className="even:bg-gray-50 even:dark:bg-gray-900"
          >
            {row.getVisibleCells().map((cell) => {
              const { style, className } = getCommonPinningStylesAndClassNames(
                cell.column
              );
              return (
                <TableCell
                  key={cell.id}
                  style={style}
                  className={clsx(
                    cell.column.columnDef.meta?.tdClassName,
                    className,
                    "bg-white",
                    cell.column.id === "actions" ? "p-1" : ""
                  )}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              );
            })}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default IncidentTableComponent;
