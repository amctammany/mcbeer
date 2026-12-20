"use client";
import React, { use } from "react";
import { HopType } from "@/types/Ingredient";
import { features } from "@/components/DataTable/DataTableFeatures";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import {
  ColumnDef,
  ColumnDefTemplate,
  createColumnHelper,
  HeaderContext,
} from "@tanstack/react-table";
import { Header } from "@/components/DataTable/Header";
import Link from "next/link";
import { sortableHeader } from "@/components/DataTable/tableHeaders";
import { HopsTableRowActions } from "./HopsTableRowActions";
import { DataTable } from "@/components/DataTable";
import { linkCell } from "@/components/DataTable/tableCells";
// import { BookType } from "lucide-react";
const columnHelper = createColumnHelper<typeof features, HopType>();

export const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    // header: "Name",
    size: 240,
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: linkCell({ key: "slug", prefix: "/hops" }),
  }),
  columnHelper.accessor("alpha", {
    header: sortableHeader("Alpha"),
  }),
  columnHelper.accessor("beta", {
    header: "Beta",
  }),
  columnHelper.accessor("cohumulone", {
    header: "CoHumulone",
  }),
  columnHelper.accessor("country", {
    header: sortableHeader("Country"),
  }),
  columnHelper.display({
    id: "actions",
    cell: HopsTableRowActions<HopType>,
  }),
]);

/**
const columns: ColumnDef<HopType>[] = [
  {
    accessorKey: "name",
    header: Header<HopType>,
    size: 240,
    cell: ({ getValue, row }) => (
      <Link
        className="hover:underline w-8"
        prefetch={false}
        href={`/hops/${row.original.slug}`}
      >
        {getValue<string>()}
      </Link>
    ),
  },
  {
    accessorKey: "alpha",
    header: Header<HopType>,
    cell: ({ getValue }) => <span>{getValue<number>() * 100}</span>,
  },
  {
    accessorKey: "beta",
    header: Header<HopType>,
    cell: ({ getValue }) => <span>{getValue<number>() * 100}</span>,
  },
  {
    accessorKey: "cohumulone",
    header: Header<HopType>,
    cell: ({ getValue }) => <span>{getValue<number>() * 100}</span>,
  },
  {
    accessorKey: "country",
    header: Header<HopType>,
    cell: ({ getValue }) => <span>{getValue<string>()}</span>,
  },
  {
    id: "actions",
    enableHiding: false,
    cell: HopsTableRowActions<HopType>,
  },
];
 * 
 */

export interface HopsTableProps {
  src: Promise<HopType[]>;
}
export const HopsTableSkeleton: React.FC = () => {
  return (
    <div>
      <div className="relative overflow-auto">
        <DataTable data={[]} columns={columns} />
      </div>
    </div>
  );
};
export const HopsTable: React.FC<HopsTableProps> = ({ src }) => {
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
export default HopsTable;
