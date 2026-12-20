"use client";
import {
  ColumnDef,
  ColumnDefTemplate,
  createColumnHelper,
  HeaderContext,
} from "@tanstack/react-table";
import { Header } from "@/components/DataTable/Header";
import Link from "next/link";
import { features } from "@/components/DataTable/DataTableFeatures";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { YeastType } from "@/types/Ingredient";
import { ArrowUpDown } from "lucide-react";
import { YeastsTableRowActions } from "./YeastsTableRowActions";
import { use } from "react";

// import { BookType } from "lucide-react";
const columnHelper = createColumnHelper<typeof features, YeastType>();
const sortableHeader: (
  name: string,
) => ColumnDefTemplate<HeaderContext<typeof features, YeastType, any>> =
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
  columnHelper.accessor("name", {
    // header: "Name",
    size: 240,
    header: sortableHeader("Name"),
    cell: ({ getValue, row }) => (
      <Link
        className="hover:underline w-8"
        prefetch={false}
        href={`/yeasts/${row.original.slug}`}
      >
        {getValue<string>()}
      </Link>
    ),
  }),
  columnHelper.accessor("attenuation", {
    header: sortableHeader("Attenuation"),
  }),
  columnHelper.accessor("flocculation", {
    header: sortableHeader("Flocculation"),
  }),
  columnHelper.accessor("tolerance", {
    header: sortableHeader("Tolerance"),
  }),
  columnHelper.accessor("country", {
    header: sortableHeader("Country"),
  }),
  columnHelper.display({
    id: "actions",
    cell: YeastsTableRowActions<YeastType>,
  }),
]);

/**
const columns: ColumnDef<YeastType>[] = [
  {
    accessorKey: "name",
    header: Header<YeastType>,
    size: 240,
    cell: ({ getValue, row }) => (
      <Link
        className="hover:underline w-8"
        prefetch={false}
        href={`/yeasts/${row.original.slug}`}
      >
        {getValue<string>()}
      </Link>
    ),
  },
  {
    accessorKey: "attenuation",
    header: Header<YeastType>,
    cell: ({ getValue }) => <span>{getValue<number>()}</span>,
  },
  {
    accessorKey: "flocculation",
    header: Header<YeastType>,
    cell: ({ getValue }) => <span>{getValue<string>()}</span>,
  },
  {
    accessorKey: "tolerance",
    header: Header<YeastType>,
    cell: ({ getValue }) => <span>{getValue<number>() * 1}</span>,
  },
  {
    accessorKey: "country",
    header: Header<YeastType>,
    cell: ({ getValue }) => <span>{getValue<string>()}</span>,
  },
  {
    id: "actions",
    enableHiding: false,
    cell: YeastsTableRowActions<YeastType>,
  },
];
 * 
import React, { use } from "react";
import { HopType, YeastType } from "@/types/Ingredient";
import { YeastsTableRowActions } from "./YeastsTableRowActions";
import { HopsTableRowActions } from "@/app/(ingredients)/hops/_components/HopsTable/HopsTableRowActions";
import { Button } from "@base-ui/react";
import { ArrowUpDown } from "lucide-react";
import { features } from "process";
 */
export interface YeastsTableProps {
  src: Promise<YeastType[]>;
}
export const YeastsTableSkeleton: React.FC = () => {
  return (
    <div>
      <div className="relative overflow-auto">
        <DataTable data={[]} columns={columns} />
      </div>
    </div>
  );
};
export const YeastsTable: React.FC<YeastsTableProps> = ({ src }) => {
  "use no memo";
  const data = use(src);
  return (
    <div>
      <div className="relative overflow-auto">
        <DataTable data={data} columns={columns} />
      </div>
    </div>
  );
};
export default YeastsTable;
