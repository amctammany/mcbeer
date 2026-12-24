import Link from "next/link";
import { features } from "./DataTableFeatures";
import {
  CellContext,
  ColumnDefTemplate,
  HeaderContext,
  RowData,
} from "@tanstack/react-table";
export type LinkCellProps = { name: string; href: string };
export function linkCell<T extends RowData>(prefix = "/", key: keyof T) {
  return ({ getValue, row }: CellContext<typeof features, T, any>) => {
    return (
      <Link
        className="hover:underline w-full"
        prefetch={false}
        href={`${prefix}/${row.original[key]}`}
      >
        {getValue<string>()}
      </Link>
    );
  };
}
export function dateCell<T extends RowData>(key: keyof T) {
  return ({ getValue }: CellContext<typeof features, T, any>) => {
    const date = getValue<Date>();
    console.log(date);
    return date ? date.toLocaleDateString() : "";
  };
}
