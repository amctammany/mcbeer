import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CellContext, RowData } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import slugify from "slugify";
//import { removeFermentable } from "@/app/Fermentables/actions";
import Link from "next/link";
import { RemoveButton } from "@/components/RemoveButton";
import { Route } from "next";
import { features } from "@/components/DataTable/DataTableFeatures";

export function FermentablesTableRowActions<T extends RowData>({
  row,
}: CellContext<typeof features, T, unknown>) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="m-auto w-full text-center"
        render={
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal />
          </Button>
        }
      ></DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem
            render={
              <Link
                href={
                  `/fermentables/${slugify(row.getValue("name"), {
                    lower: true,
                  })}/fork` as Route
                }
              >
                <span>Fork</span>
              </Link>
            }
          ></DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            render={
              <RemoveButton
                name="slug"
                id={slugify(row.getValue("name"), { lower: true })}
                // eslint-disable-next-line
                action={(e: any) => console.log(e)}
              />
            }
          ></DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
