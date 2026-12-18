import { unauthorized } from "next/navigation";
import { fetchBreweryUser } from "@/app/brewery/queries";
import { cachedAuth } from "@/lib/verifySession";
import BatchTableToolbar from "../../../batches/_components/BatchTable/BatchTableToolbar";
import BatchTableContainer from "../../../batches/_components/BatchTable/BatchTableContainer";
// import { updateBrewery, updateBreweryInventory } from "@/app/brewery/actions";
export type BreweryPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BreweryBatchesPage({ params }: BreweryPageProps) {
  const { id: breweryId } = await params;
  const session = await cachedAuth();
  // const asession = await auth.api.getSession({
  //   headers: await headers(), // you need to pass the headers object.
  // });
  if (!session?.user) unauthorized();
  //   const batches = await fetchBreweryBatches(breweryId);
  const user = await fetchBreweryUser(breweryId, session.user.id);
  if (!user) {
    throw new Error("User not found");
  }
  if (!user.brewery) throw new Error("Brewery not found");
  //   const brewery = { ...user.brewery, userId: user.userId };
  return (
    <div>
      <BatchTableToolbar id={breweryId} />
      <BatchTableContainer id={breweryId} />
    </div>
  );
}
