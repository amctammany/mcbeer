"use client";
import {
  ColumnDef,
  ColumnDefTemplate,
  createColumnHelper,
  HeaderContext,
} from "@tanstack/react-table";
import { Header } from "@/components/DataTable/Header";
import Link from "next/link";
import { StylesTableRowActions } from "./StylesTableRowActions";
import { DataTable } from "@/components/DataTable";
import { Style } from "@/generated/prisma/client";
import { features } from "@/components/DataTable/DataTableFeatures";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
// import { BookType } from "lucide-react";
// import { BookType } from "lucide-react";
const columnHelper = createColumnHelper<typeof features, Style>();
const sortableHeader: (
  name: string,
) => ColumnDefTemplate<HeaderContext<typeof features, Style, any>> =
  (name: string) =>
  ({ column }) => {
    return (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        {name}
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    );
  };
export const columns = columnHelper.columns([
  columnHelper.accessor("identifier", {
    header: sortableHeader("Identifier"),
  }),
  columnHelper.accessor("name", {
    // header: "Name",
    size: 240,
    header: sortableHeader("Name"),
  }),
  columnHelper.display({
    id: "actions",
    cell: StylesTableRowActions<Style>,
  }),
]);

/**
const columns: ColumnDef<Style>[] = [
  {
    accessorKey: "identifier",
    header: Header<Style>,
    size: 118,
    cell: ({ getValue }) => (
      <Link
        className="hover:underline w-8"
        prefetch={false}
        href={`/styles/${slugify(getValue<string>(), { lower: true })}`}
      >
        {getValue<string>()}
      </Link>
    ),
  },

  {
    accessorKey: "name",
    size: 200,
    header: Header<Style>,
    cell: ({ getValue }) => <span>{getValue<string>()}</span>,
  },
  {
    id: "actions",
    enableHiding: false,
    cell: StylesTableRowActions<Style>,
  },
];
 * 
import React from "react";
import { Style } from "@/generated/prisma/client";
import { features } from "@/components/DataTable/DataTableFeatures";
import { features } from "@/components/DataTable/DataTableFeatures";
import { Button } from "@base-ui/react";
import { ArrowUpDown } from "lucide-react";
 */
export interface StylesTableProps {
  src: Style[];
}
export const StylesTable: React.FC<StylesTableProps> = ({ src }) => {
  return (
    <div>
      <DataTable columns={columns} data={src} />
    </div>
  );
};
export default StylesTable;
