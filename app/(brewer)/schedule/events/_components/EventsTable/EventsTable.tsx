import { BrewEventType } from "@/types/Brewery";
import React from "react";

export type EventsTableProps = {
  events?: BrewEventType[];
};
export default function EventsTable({ events = [] }: EventsTableProps) {
  return (
    <div>
      {events.map((event) => (
        <div key={event.id}>{JSON.stringify(event)}</div>
      ))}
    </div>
  );
}
