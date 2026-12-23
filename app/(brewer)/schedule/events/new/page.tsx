import { fetchBrewery } from "@/app/brewery/queries";
import { cachedAuth } from "@/lib/verifySession";
import { unauthorized } from "next/navigation";
import React from "react";
import EventEditor from "../_components/EventEditor/EventEditor";
import { getBrewSchedule } from "../../queries";
import { BrewEventInputType, BrewEventType } from "@/types/Brewery";
import { createBrewEvent } from "../../actions";

export interface ScheduleEventCreatorPageProps {
  params: Promise<{
    id: string;
  }>;
}
export default async function ScheduleEventCreatorPage({
  params,
}: ScheduleEventCreatorPageProps) {
  const session = await cachedAuth();

  if (!session?.user) unauthorized();
  const schedule = await getBrewSchedule(session.user.defaultBreweryId);
  const event = { scheduleId: schedule.id } as BrewEventInputType;
  return (
    <div>
      <EventEditor schedule={schedule} src={event} action={createBrewEvent} />
    </div>
  );
}
