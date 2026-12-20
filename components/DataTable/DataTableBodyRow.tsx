import { ReactTable, Row, RowData } from "@tanstack/react-table";
import { features } from "./DataTableFeatures";
import { VirtualItem, Virtualizer } from "@tanstack/react-virtual";
import { TableCell, TableRow } from "../ui/table";
type Person = any;
interface TableBodyRowProps<T extends RowData = any> {
  row: Row<typeof features, T>;
  virtualRow: VirtualItem;
  rowVirtualizer: Virtualizer<HTMLDivElement, HTMLTableRowElement>;
  table: ReactTable<typeof features, T>;
}

export function DataTableBodyRow({
  row,
  virtualRow,
  rowVirtualizer,
  table,
}: TableBodyRowProps) {
  return (
    <TableRow
      data-index={virtualRow.index} // needed for dynamic row height measurement
      ref={(node) => rowVirtualizer.measureElement(node)} // measure dynamic row height
      key={row.id}
      style={{
        display: "flex",
        position: "absolute",
        transform: `translateY(${virtualRow.start}px)`, // this should always be a `style` as it changes on scroll
        width: "100%",
      }}
      /*

      style={{
        display: "flex",
        position: "absolute",
        transform: `translateY(${virtualRow.start}px)`, // this should always be a `style` as it changes on scroll
        width: "100%",
      }}
        */
    >
      {row.getAllCells().map((cell) => {
        return (
          <TableCell
            key={cell.id}
            style={{
              display: "flex",
              width: cell.column.getSize(),
            }}
            /**
            style={{
              display: "flex",
              width: cell.column.getSize(),
            }}
             * 
             */
          >
            <table.FlexRender cell={cell} />
          </TableCell>
        );
      })}
    </TableRow>
  );
}

/**
import { flexRender, Row } from "@tanstack/react-table";
import { TableCell, TableRow } from "../ui/table";
import { VirtualItem, Virtualizer } from "@tanstack/react-virtual";

interface DataTableBodyRowProps {
  row: Row<any>;
  virtualRow: VirtualItem;
  rowVirtualizer: Virtualizer<HTMLDivElement, HTMLTableRowElement>;
}

export function DataTableBodyRow({
  row,
  virtualRow,
  rowVirtualizer,
}: DataTableBodyRowProps) {
  return (
    <TableRow
      className="flex absolute w-full "
      style={{ transform: `translateY(${virtualRow.start}px)` }}
      data-index={virtualRow.index}
      ref={(node) => rowVirtualizer.measureElement(node)}
      key={row.id}
      //                    style={{ transform: `translateY(${virtualRow.start}px)` }}
      data-state={row.getIsSelected() && "selected"}
    >
      {row.getVisibleCells().map((cell) => (
        <TableCell
          key={cell.id}
          style={{ width: cell.column.getSize() }}
          className="flex my-auto not-first:px-6"
        >
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </TableCell>
      ))}
    </TableRow>
  );
}

 * 
 */
