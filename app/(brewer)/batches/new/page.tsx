import BatchEditor from "@/app/(brewer)/batches/_components/BatchEditor/BatchEditor";
import { fetchBreweryUser } from "@/app/brewery/queries";
import { cachedAuth, verifySession } from "@/lib/verifySession";
import { unauthorized } from "next/navigation";
import { createBatch } from "../actions";
import { getBreweryFolders } from "@/app/recipes/queries";
// export type BatchCreatorPageProps = {
// params: Promise<{ id: string }>;
// };
export default async function BatchCreatorPage() {
  // const { id: breweryId } = await params;
  const session = await cachedAuth();

  if (!session?.user) unauthorized();
  // const user = await fetchBreweryUser(breweryId, session.user.id);
  const recipeFolders = getBreweryFolders(session.user.defaultBreweryId);

  const src = { breweryId: session.user.defaultBreweryId };
  return <BatchEditor src={src} action={createBatch} folders={recipeFolders} />;
}
