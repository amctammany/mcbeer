import { BrewEventType } from "@/types/Brewery";
import React from "react";

export type EventsTableProps = {
  events?: BrewEventType[];
};
export default function EventsTable({ events = [] }: EventsTableProps) {
  return <div>EventsTable</div>;
}
