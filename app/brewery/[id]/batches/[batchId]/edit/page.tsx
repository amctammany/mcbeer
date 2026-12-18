import BatchEditor from "@/app/brewery/_components/BatchEditor/BatchEditor";
import { createBatch, updateBatch } from "@/app/brewery/actions";
import { fetchBatch, fetchBreweryUser } from "@/app/brewery/queries";
import { cachedAuth, verifySession } from "@/lib/verifySession";
import { unauthorized } from "next/navigation";
export type BatchEditorPageProps = {
  params: Promise<{ id: string; batchId: string }>;
};
export default async function BatchEditorPage({
  params,
}: BatchEditorPageProps) {
  const { id: breweryId, batchId } = await params;
  const session = await cachedAuth();

  if (!session?.user) unauthorized();
  const user = await fetchBreweryUser(breweryId, session.user.id);

  const batch = await fetchBatch(batchId);
  return <BatchEditor src={batch} action={updateBatch} />;
}
