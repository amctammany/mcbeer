import { fetchBrewery } from "@/app/brewery/queries";
import { cachedAuth } from "@/lib/verifySession";
import { notFound, unauthorized } from "next/navigation";
import React from "react";
import { fetchEvent } from "../../queries";
import EventDisplay from "../_components/EventDisplay/EventDisplay";
import EventDisplayToolbar from "../_components/EventDisplay/EventDisplayToolbar";

export interface ScheduleEventDisplayPageProps {
  params: Promise<{
    id: string;
  }>;
}
export default async function ScheduleEventDisplayPage({
  params,
}: ScheduleEventDisplayPageProps) {
  const { id } = await params;
  // const session = await cachedAuth();

  // if (!session?.user) unauthorized();
  const event = await fetchEvent(id);
  if (!event) notFound();
  return (
    <div>
      <EventDisplayToolbar src={event} />
      <EventDisplay src={event} />
    </div>
  );
}
