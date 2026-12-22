import { fetchBrewery } from "@/app/brewery/queries";
import { cachedAuth } from "@/lib/verifySession";
import { unauthorized } from "next/navigation";
import React from "react";

export interface ScheduleEventEditorPageProps {
  params: Promise<{
    id: string;
  }>;
}
export default async function ScheduleEventEditorPage({
  params,
}: ScheduleEventEditorPageProps) {
  const session = await cachedAuth();

  if (!session?.user) unauthorized();
  const brewery = await fetchBrewery(session.user.defaultBreweryId);
  return <div>Events</div>;
}
