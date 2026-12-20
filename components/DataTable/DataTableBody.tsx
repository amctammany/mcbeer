import { ReactTable, RowData } from "@tanstack/react-table";
import { features } from "./DataTableFeatures";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useEffect } from "react";
import { DataTableBodyRow } from "./DataTableBodyRow";
import { TableBody } from "../ui/table";

export interface DataTableBodyProps<T extends RowData = any> {
  table: ReactTable<typeof features, T>;
  tableContainerRef: React.RefObject<HTMLDivElement | null>;
}

export function DataTableBody({
  table,
  tableContainerRef,
}: DataTableBodyProps) {
  const { rows } = table.getRowModel();

  // Important: Keep the row virtualizer in the lowest component possible to avoid unnecessary re-renders.
  const rowVirtualizer = useVirtualizer<HTMLDivElement, HTMLTableRowElement>({
    count: rows.length,
    estimateSize: () => 33, // estimate row height for accurate scrollbar dragging
    getScrollElement: () => tableContainerRef.current,
    // measure dynamic row height, except in firefox because it measures table border height incorrectly
    measureElement:
      typeof window !== "undefined" &&
      navigator.userAgent.indexOf("Firefox") === -1
        ? (element) => element.getBoundingClientRect().height
        : undefined,
    overscan: 5,
  });

  useEffect(() => {
    rowVirtualizer.measure();
  }, []);

  return (
    <TableBody
      style={{
        display: "grid",
        height: `${rowVirtualizer.getTotalSize()}px`, // tells scrollbar how big the table is
        position: "relative", // needed for absolute positioning of rows
      }}
    >
      {rowVirtualizer.getVirtualItems().map((virtualRow) => {
        const row = rows[virtualRow.index];
        return (
          <DataTableBodyRow
            key={row.id}
            row={row}
            virtualRow={virtualRow}
            rowVirtualizer={rowVirtualizer}
            table={table}
          />
        );
      })}
    </TableBody>
  );
}

/**
import { Row, RowData, ReactTable, Table } from "@tanstack/react-table";
import { TableBody, TableCell, TableRow } from "../ui/table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { DataTableBodyRow } from "./DataTableBodyRow";
import { useEffect, useState } from "react";
import { features } from "./DataTableFeatures";

interface TableBodyProps<T extends RowData = any> {
  table: ReactTable<typeof features, T>;
  tableContainerRef: React.RefObject<HTMLDivElement | null>;
}

export function DataTableBody({ table, tableContainerRef }: TableBodyProps) {
  // "use no memo";
  const { rows } = table.getRowModel();
  const columns = table.getAllColumns();
  console.log({ rows, columns });
  const [loaded, reset] = useState<boolean>(false);
  useEffect(() => {
    if (tableContainerRef.current && !loaded) {
      reset(true);
    }
  }, [tableContainerRef]);
  // Important: Keep the row virtualizer in the lowest component possible to avoid unnecessary re-renders.
  const rowVirtualizer = useVirtualizer<HTMLDivElement, HTMLTableRowElement>({
    count: rows.length,
    estimateSize: () => 33, //estimate row height for accurate scrollbar dragging
    getScrollElement: () => tableContainerRef.current,
    //measure dynamic row height, except in firefox because it measures table border height incorrectly
    measureElement:
      typeof window !== "undefined" &&
      navigator.userAgent.indexOf("Firefox") === -1
        ? (element) => element?.getBoundingClientRect().height
        : undefined,
    overscan: 25,
  });
  return tableContainerRef.current ? (
    <TableBody
      className="grid relative "
      style={{ height: `${rowVirtualizer.getTotalSize()}px` }}
    >
      {table.getRowModel().rows?.length ? (
        rowVirtualizer.getVirtualItems().map((virtualRow) => {
          const row = table.getRowModel().rows[virtualRow.index] as Row<
            typeof features,
            any
          >;
          return (
            <DataTableBodyRow
              key={row.id}
              row={row}
              virtualRow={virtualRow}
              rowVirtualizer={rowVirtualizer}
            />
          );
        })
      ) : (
        <TableRow>
          <TableCell colSpan={columns.length} className="h-24 text-center">
            No results.
          </TableCell>
        </TableRow>
      )}
    </TableBody>
  ) : (
    <TableBody>
      <TableRow>
        <TableCell colSpan={columns.length} className="h-24 text-center">
          Loading...
        </TableCell>
      </TableRow>
    </TableBody>
  );
}

 * 
 */
