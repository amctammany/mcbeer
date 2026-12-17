import { verifySession } from "@/lib/verifySession";
import { notFound, unauthorized } from "next/navigation";
import HopSensory from "@/app/(ingredients)/hops/_components/HopSensory/HopSensory";
import {
  createHopSensoryPanel,
  updateHopSensoryPanel,
} from "@/app/(ingredients)/hops/actions";
import { getHopSensoryPanel } from "@/app/(ingredients)/hops/queries";
import { HopSensoryPanelType } from "@/types/Ingredient";

export type NewHopSensoryPageProps = {
  params: Promise<{ slug: string }>;
};
export default async function NewHopSensoryPage({
  params,
}: NewHopSensoryPageProps) {
  const { slug } = await params;
  //   const prefs = await getPreferences();
  //   const hop = await getHop(slug);
  // const prefs = await getPreferences();
  const session = await verifySession(`/hops/${slug}/sensory/new`);
  if (!session?.user) unauthorized();

  const hopSensoryPanel = {
    userId: session.user.id,
    hopSlug: slug,
  } as HopSensoryPanelType;
  return (
    <div>
      <HopSensory
        src={hopSensoryPanel}
        action={createHopSensoryPanel}
        // create={createHopSensoryPanel}
        // update={updateHopSensoryPanel}
      />
    </div>
  );
}
