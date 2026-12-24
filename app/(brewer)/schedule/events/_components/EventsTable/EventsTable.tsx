"use client";
import { BrewEventType } from "@/types/Brewery";
import Link from "next/link";
import React from "react";
import { columns } from "./EventsTableColumns";
import { DataTable } from "@/components/DataTable";

export type EventsTableProps = {
  events?: BrewEventType[];
};
export default function EventsTable({ events = [] }: EventsTableProps) {
  return (
    <div>
      <div className="relative overflow-auto min-h-20">
        <DataTable data={events} columns={columns} />
      </div>
    </div>
  );
}
