"use client";

import { features } from "@/components/DataTable/DataTableFeatures";
import { FermentableType } from "@/types/Ingredient";
import {
  ColumnDefTemplate,
  createColumnHelper,
  HeaderContext,
} from "@tanstack/react-table";
import { FermentablesTableRowActions } from "./FermentablesTableRowActions";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
const sortableHeader: (
  name: string,
) => ColumnDefTemplate<
  HeaderContext<typeof features, FermentableType, number | undefined>
> =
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
const columnHelper = createColumnHelper<typeof features, FermentableType>();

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
  }),
  columnHelper.accessor("color", {
    header: sortableHeader("Color"),
  }),
  columnHelper.accessor("maxUsage", {
    header: "Max Usage",
  }),
  columnHelper.accessor("potential", {
    header: "Potential",
  }),
  columnHelper.accessor("country", {
    header: "Country",
  }),
  columnHelper.display({
    id: "actions",
    cell: FermentablesTableRowActions<FermentableType>,
  }),
]);
