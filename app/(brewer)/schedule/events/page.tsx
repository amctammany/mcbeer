import { fetchBrewery } from "@/app/brewery/queries";
import { cachedAuth } from "@/lib/verifySession";
import React from "react";
import EventsTableToolbar from "./_components/EventsTable/EventsTableToolbar";
import EventsTable from "./_components/EventsTable/EventsTable";
import { fetchEvents, getBrewSchedule } from "../queries";

export default async function ScheduleEventsPage() {
  const session = await cachedAuth();

  if (!session) return null;
  const schedule = await getBrewSchedule(session.user.defaultBreweryId);
  const events = await fetchEvents({
    brewScheduleId: schedule.id,
  });
  return (
    <div>
      <EventsTableToolbar />
      <EventsTable events={events} />
    </div>
  );
}
