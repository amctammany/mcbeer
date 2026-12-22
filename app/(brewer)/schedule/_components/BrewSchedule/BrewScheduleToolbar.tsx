"use client";
import BackButton from "@/components/Button/BackButton";
import IconButton from "@/components/Button/IconButton";
import { TopBar } from "@/components/TopBar/TopBar";
import { CalendarIcon, PlusIcon } from "lucide-react";
export type BrewScheduleToolbarProps = {
  src?: any;
};
export default function BrewScheduleToolbar({ src }: BrewScheduleToolbarProps) {
  return (
    <TopBar breadcrumbs={[{ title: "Schedule", url: "/schedule" }]}>
      <IconButton icon={CalendarIcon} href="/schedule/events">
        Events
      </IconButton>
      <IconButton icon={PlusIcon} href="/schedule/events/new">
        New
      </IconButton>
    </TopBar>
  );
}
