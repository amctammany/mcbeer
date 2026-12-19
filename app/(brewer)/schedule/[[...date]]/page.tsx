import { cachedAuth } from "@/lib/verifySession";
import { unauthorized } from "next/navigation";
import { getBrewSchedule } from "../queries";
import BrewSchedule from "@/app/(brewer)/schedule/_components/BrewSchedule/BrewSchedule";

export default async function SchedulePage() {
  const session = await cachedAuth();

  if (!session?.user) unauthorized();
  const schedule = await getBrewSchedule(session.user.defaultBreweryId);
  return (
    <div>
      <BrewSchedule src={schedule} />
    </div>
  );
}
