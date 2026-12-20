import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Vessel } from "@/generated/prisma/client";
import { getAllDaysOfYear } from "@/lib/utils";
import { BrewScheduleType, ExtendedBrewScheduleType } from "@/types/Brewery";
import { useTable } from "@tanstack/react-table";
import React from "react";

export type BrewScheduleProps = {
  src?: ExtendedBrewScheduleType;
};

export default function BrewSchedule({ src }: BrewScheduleProps) {
  console.log(getAllDaysOfYear(2026));
  const vessels = src?.brewery?.vessels ?? ([] as Vessel[]);
  // All importa
  return (
    <div>
      {vessels.map(({ id, name }) => (
        <div key={id}>{name}</div>
      ))}
      BrewSchedule
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Monday</TableHead>
              <TableHead>Tuesday</TableHead>
              <TableHead>Wednesday</TableHead>
              <TableHead>Thursday</TableHead>
              <TableHead>Friday</TableHead>
              <TableHead>Saturday</TableHead>
              <TableHead>Sunday</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody></TableBody>
        </Table>
      </div>
    </div>
  );
}
