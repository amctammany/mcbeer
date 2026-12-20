import { cachedAuth } from "@/lib/verifySession";
import { unauthorized } from "next/navigation";
import { getBrewSchedule } from "../queries";
import BrewSchedule from "@/app/(brewer)/schedule/_components/BrewSchedule/BrewSchedule";
import BrewScheduleToolbar from "../_components/BrewSchedule/BrewScheduleToolbar";

export default async function SchedulePage() {
  const session = await cachedAuth();

  if (!session?.user) unauthorized();
  const schedule = await getBrewSchedule(session.user.defaultBreweryId);
  return (
    <div>
      <BrewScheduleToolbar src={schedule} />
      <BrewSchedule src={schedule} />
    </div>
  );
}
