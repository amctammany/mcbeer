import BatchEditor from "@/app/(brewer)/batches/_components/BatchEditor/BatchEditor";
import { createBatch } from "@/app/(brewer)/batches/actions";
import { fetchBreweryUser } from "@/app/brewery/queries";
import { cachedAuth, verifySession } from "@/lib/verifySession";
import { unauthorized } from "next/navigation";
export type BatchCreatorPageProps = {
  params: Promise<{ id: string }>;
};
export default async function BatchCreatorPage({
  params,
}: BatchCreatorPageProps) {
  const { id: recipeId } = await params;
  const session = await cachedAuth();

  if (!session?.user) unauthorized();
  const user = await fetchBreweryUser(
    session.user.defaultBreweryId,
    session.user.id,
  );

  const src = {
    recipeId,
    breweryId: user.breweryId,
    og: 0,
    fg: 0,
    mashPh: 0,
    runoffPh: 0,
    preboilGravity: 0,
    preboilVolume: 0,
    postboilGravity: 0,
    postboilVolume: 0,
    kettleTopOff: 0,
    fermenterTopOff: 0,
    batchSize: 0,
  };
  return <BatchEditor src={src} action={createBatch} />;
}
