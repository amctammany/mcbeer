import Link from "next/link";
import { features } from "./DataTableFeatures";
import {
  CellContext,
  ColumnDefTemplate,
  HeaderContext,
  RowData,
} from "@tanstack/react-table";
export type LinkCellProps = { name: string; href: string };
export function linkCell<T extends RowData>({
  prefix = "/",
  key,
}: {
  prefix?: string;
  key: keyof T;
}) {
  return ({ getValue, row }: CellContext<typeof features, T, unknown>) => {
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
