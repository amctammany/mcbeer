import {
  ColumnDefTemplate,
  HeaderContext,
  RowData,
} from "@tanstack/react-table";
import { Button } from "../ui/button";
import { ArrowUpDown } from "lucide-react";
import { features } from "./DataTableFeatures";
import Link from "next/link";

export function sortableHeader<T extends RowData>(name: string) {
  //   name: string,
  // ) => ColumnDefTemplate<HeaderContext<typeof features, T, any>> =
  const fn = (({ column }) => {
    return (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        {name}
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    );
  }) as ColumnDefTemplate<HeaderContext<typeof features, T, any>>;
  return fn;
}

// export function linkHeader<T extends RowData>({
//   column,
// }) {
//   //   name: string,
//   // ) => ColumnDefTemplate<HeaderContext<typeof features, T, any>> =
//   const name = column.getValue<string>();

//     return <Link href={href}>{name}</Link>;
//   // }) as ColumnDefTemplate<HeaderContext<typeof features, T, any>>;
// }
