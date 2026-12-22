import IconButton from "@/components/Button/IconButton";
import { TopBar } from "@/components/TopBar/TopBar";
import { Pencil, PlusIcon, Split } from "lucide-react";
import React from "react";

export default function EventsTableToolbar() {
  return (
    <TopBar
      breadcrumbs={[
        { title: "Schedule", url: "/schedule" },
        { title: "Events", url: "/schedule/events" },
      ]}
    >
      <IconButton icon={PlusIcon} href={`/schedule/events/new`}>
        New
      </IconButton>
    </TopBar>
  );
}
