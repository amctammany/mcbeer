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

import { sortableHeader } from "@/components/DataTable/tableHeaders";
import { linkCell } from "@/components/DataTable/tableCells";
const columnHelper = createColumnHelper<typeof features, FermentableType>();

export const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    // header: "Name",
    size: 240,
    header: sortableHeader("Name"),
    cell: linkCell("/fermentables", "slug"),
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
