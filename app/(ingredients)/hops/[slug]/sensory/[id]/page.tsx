import { verifySession } from "@/lib/verifySession";
import { notFound, unauthorized } from "next/navigation";
import HopSensory from "@/app/(ingredients)/hops/_components/HopSensory/HopSensory";
import {
  createHopSensoryPanel,
  updateHopSensoryPanel,
} from "@/app/(ingredients)/hops/actions";
import { getHopSensoryPanel } from "@/app/(ingredients)/hops/queries";

export type HopSensoryPageProps = {
  params: Promise<{ slug: string; id: string }>;
};
export default async function HopSensoryPage({ params }: HopSensoryPageProps) {
  const { slug, id } = await params;
  //   const prefs = await getPreferences();
  //   const hop = await getHop(slug);
  // const prefs = await getPreferences();
  const session = await verifySession(`/hops/${slug}/sensory/${id}`);
  if (!session?.user) unauthorized();

  const hopSensoryPanel = await getHopSensoryPanel(id);
  if (!hopSensoryPanel) notFound();
  return (
    <div>
      <HopSensory src={hopSensoryPanel} action={updateHopSensoryPanel} />
    </div>
  );
}
