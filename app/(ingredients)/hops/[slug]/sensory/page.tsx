import React from "react";
import { getHop, getHopSensoryPanels } from "@/app/(ingredients)/hops/queries";
import { adjustUnits } from "@/lib/Converter/adjustUnits";
import { getPreferences } from "@/app/admin/queries";
import { notFound, unauthorized } from "next/navigation";
import { HopMask } from "@/lib/Converter/Masks";
import HopSensory from "../../_components/HopSensory/HopSensory";
import HopSensoryToolbar from "../../_components/HopSensory/HopSensoryToolbar";
import { createHopSensoryPanel, updateHopSensoryPanel } from "../../actions";
import { cachedAuth, verifySession } from "@/lib/verifySession";

export type HopSensoryPageProps = {
  params: Promise<{ slug: string }>;
};
export default async function HopSensoryPage({ params }: HopSensoryPageProps) {
  const { slug } = await params;
  //   const prefs = await getPreferences();
  //   const hop = await getHop(slug);
  // const prefs = await getPreferences();
  const session = await verifySession(`/hops/${slug}/sensory`);
  if (!session?.user) unauthorized();

  const hopSensoryPanels = await getHopSensoryPanels({
    userId: session.user.id,
    slug,
  });
  //   if (!hop) notFound();
  return (
    <div>
      <HopSensory
        src={hopSensoryPanels}
        create={createHopSensoryPanel}
        update={updateHopSensoryPanel}
      />
    </div>
  );
}
