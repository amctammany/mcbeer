"use client";

import { DataTable } from "@/components/DataTable";
import { features } from "@/components/DataTable/DataTableFeatures";
import { BatchType } from "@/types/Brewery";
import {
  ColumnDefTemplate,
  createColumnHelper,
  HeaderContext,
} from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { use } from "react";
import { BatchTableRowActions } from "./BatchTableRowActions";
import { Button } from "@/components/ui/button";
// import { BookType } from "lucide-react";
// import { BookType } from "lucide-react";
import { sortableHeader } from "@/components/DataTable/tableHeaders";
import { dateCell, linkCell } from "@/components/DataTable/tableCells";
const columnHelper = createColumnHelper<typeof features, BatchType>();
//   name: string,
// ) => ColumnDefTemplate<HeaderContext<typeof features, BatchType, any>> =
//   (name: string) =>
//   ({ column }) => {
//     return (
//       <Button
//         variant="ghost"
//         onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
//       >
//         {name}
//         <ArrowUpDown className="ml-2 h-4 w-4" />
//       </Button>
//     );
//   };
export const columns = columnHelper.columns([
  columnHelper.accessor("id", {
    size: 220,
    header: sortableHeader("Id"),
    cell: linkCell("/batches", "id"),
  }),
  columnHelper.accessor("startDate", {
    // header: "Name",
    size: 240,
    header: sortableHeader("Start Date"),
    cell: dateCell("startDate"),
  }),
  columnHelper.accessor("vessel.name", {
    size: 120,
    header: sortableHeader("Vessel Name"),
  }),
  columnHelper.accessor("recipe.name", {
    size: 120,
    header: sortableHeader("Recipe Name"),
  }),
  columnHelper.display({
    id: "actions",
    cell: BatchTableRowActions<BatchType>,
  }),
]);
export function BatchTable({ src }: { src: Promise<BatchType[]> }) {
  "use no memo";
  const data = use(src);
  return (
    <div>
      <div className="relative overflow-auto min-h-20">
        <DataTable data={data} columns={columns} />
      </div>
    </div>
  );
}
export default BatchTable;
