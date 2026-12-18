import BatchEditor from "@/app/brewery/_components/BatchEditor/BatchEditor";
import { createBatch } from "@/app/brewery/actions";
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

  const src = { recipeId, breweryId: user.breweryId };
  return <BatchEditor src={src} action={createBatch} />;
}
