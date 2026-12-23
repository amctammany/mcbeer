import { fetchBrewery } from "@/app/brewery/queries";
import { cachedAuth } from "@/lib/verifySession";
import { notFound, unauthorized } from "next/navigation";
import React from "react";
import { fetchEvent, getBrewSchedule } from "../../../queries";
import EventEditor from "../../_components/EventEditor/EventEditor";
import { updateBrewEvent } from "../../../actions";

export interface ScheduleEventEditorPageProps {
  params: Promise<{
    id: string;
  }>;
}
export default async function ScheduleEventEditorPage({
  params,
}: ScheduleEventEditorPageProps) {
  const { id } = await params;
  const session = await cachedAuth();

  if (!session?.user) unauthorized();
  const schedule = await getBrewSchedule(session.user.defaultBreweryId);
  // const brewery = await fetchBrewery(session.user.defaultBreweryId);
  const event = await fetchEvent(id);
  if (!event) notFound();
  return (
    <div>
      <EventEditor src={event} schedule={schedule} action={updateBrewEvent} />
    </div>
  );
}
