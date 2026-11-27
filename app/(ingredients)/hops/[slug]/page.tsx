import React from "react";
import { getHop } from "../queries";
import HopDisplay from "../_components/HopDisplay/HopDisplay";
import { adjustUnits } from "@/lib/Converter/adjustUnits";
import { getPreferences } from "@/app/admin/queries";
import { notFound } from "next/navigation";
import { HopMask } from "@/lib/Converter/Masks";
import HopDisplayToolbar from "../_components/HopDisplay/HopDisplayToolbar";
import { cachedAuth } from "@/lib/verifySession";

export type HopDisplayPageProps = {
  params: Promise<{ slug: string }>;
};
export default async function HopDisplayPage({ params }: HopDisplayPageProps) {
  const { slug } = await params;
  // const session = await cach
  const session = await cachedAuth();
  const prefs = await getPreferences();
  const hop = await getHop(slug);
  // const prefs = await getPreferences();
  if (!hop) notFound();
  const adjusted = adjustUnits({
    src: hop,
    mask: HopMask,
    prefs,
    precision: 4,
    dir: true,
    inline: false,
  });
  return (
    <div>
      <HopDisplayToolbar hop={adjusted} />
      <HopDisplay src={adjusted} userId={session?.user.id} />
    </div>
  );
}
