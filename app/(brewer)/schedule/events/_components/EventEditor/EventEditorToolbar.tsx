import IconButton from "@/components/Button/IconButton";
import { TopBar } from "@/components/TopBar/TopBar";
import { BrewEventInputType, BrewEventType } from "@/types/Brewery";
import { Pencil, PlusIcon, SaveIcon, Split } from "lucide-react";
import React from "react";

export type EventEditorToolbarProps = {
  src?: BrewEventInputType;
};
export default function EventEditorToolbar({ src }: EventEditorToolbarProps) {
  return (
    <TopBar
      breadcrumbs={[
        { title: "Schedule", url: "/schedule" },
        { title: "Events", url: "/schedule/events" },
        ...(src?.id
          ? [{ title: src.name!, url: `/schedule/events/${src.id}` }]
          : [{ title: "New Event" }]),
      ]}
    >
      <IconButton type="submit" icon={SaveIcon}>
        Save
      </IconButton>
    </TopBar>
  );
}
