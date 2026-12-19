import BatchEditor from "@/app/(brewer)/batches/_components/BatchEditor/BatchEditor";
import { cachedAuth, verifySession } from "@/lib/verifySession";
import { unauthorized } from "next/navigation";
import { updateBatch } from "../../actions";
import { fetchBatch } from "../../queries";
export type BatchEditorPageProps = {
  params: Promise<{ id: string }>;
};
export default async function BatchEditorPage({
  params,
}: BatchEditorPageProps) {
  const { id } = await params;
  const session = await cachedAuth();

  if (!session?.user) unauthorized();
  // const user = await fetchBreweryUser(breweryId, session.user.id);

  const batch = await fetchBatch(id);
  return <BatchEditor src={batch} action={updateBatch} />;
}
