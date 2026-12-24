import { sortableHeader } from "@/components/DataTable/tableHeaders";
import { linkCell, dateCell } from "@/components/DataTable/tableCells";
import { createColumnHelper } from "@tanstack/react-table";
import { features } from "@/components/DataTable/DataTableFeatures";
import { BrewEventType } from "@/types/Brewery";
import { EventsTableRowActions } from "./EventsTableRowActions";

const columnHelper = createColumnHelper<typeof features, BrewEventType>();

export const columns = columnHelper.columns([
  columnHelper.accessor("id", {
    size: 220,
    header: sortableHeader("Id"),
    cell: linkCell("/schedule/events", "id"),
  }),
  columnHelper.accessor("startDate", {
    // header: "Name",
    size: 240,
    header: sortableHeader("Start Date"),
  }),
  columnHelper.accessor("duration", {
    size: 120,
    header: sortableHeader("Duration"),
  }),
  columnHelper.display({
    id: "actions",
    cell: EventsTableRowActions<BrewEventType>,
  }),
]);
