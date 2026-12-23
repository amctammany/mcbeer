import IconButton from "@/components/Button/IconButton";
import { TopBar } from "@/components/TopBar/TopBar";
import { BrewEventInputType, BrewEventType } from "@/types/Brewery";
import { Pencil, PlusIcon, SaveIcon, Split } from "lucide-react";
import React from "react";

export type EventDisplayToolbarProps = {
  src: BrewEventType;
};
export default function EventDisplayToolbar({ src }: EventDisplayToolbarProps) {
  return (
    <TopBar
      breadcrumbs={[
        { title: "Schedule", url: "/schedule" },
        { title: "Events", url: "/schedule/events" },
        { title: src.name!, url: `/schedule/events/${src.id}` },
      ]}
    >
      <IconButton icon={Pencil} href={`/schedule/events/${src.id}/edit`}>
        Edit
      </IconButton>
    </TopBar>
  );
}
