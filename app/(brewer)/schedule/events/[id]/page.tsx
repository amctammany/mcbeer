import { fetchBrewery } from "@/app/brewery/queries";
import { cachedAuth } from "@/lib/verifySession";
import { unauthorized } from "next/navigation";
import React from "react";

export interface ScheduleEventDisplayPageProps {
  params: Promise<{
    id: string;
  }>;
}
export default async function ScheduleEventDisplayPage({
  params,
}: ScheduleEventDisplayPageProps) {
  const session = await cachedAuth();

  if (!session?.user) unauthorized();
  const brewery = await fetchBrewery(session.user.defaultBreweryId);
  return <div>Events</div>;
}
