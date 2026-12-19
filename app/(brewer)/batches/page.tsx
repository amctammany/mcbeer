import { unauthorized } from "next/navigation";
import { fetchBreweryUser } from "@/app/brewery/queries";
import { cachedAuth } from "@/lib/verifySession";
import BatchTableToolbar from "./_components/BatchTable/BatchTableToolbar";
import BatchTableContainer from "./_components/BatchTable/BatchTableContainer";
// import { updateBrewery, updateBreweryInventory } from "@/app/brewery/actions";

export default async function BatchesPage() {
  const session = await cachedAuth();
  // const asession = await auth.api.getSession({
  //   headers: await headers(), // you need to pass the headers object.
  // });
  if (!session?.user) unauthorized();
  const breweryId = session.user.defaultBreweryId;
  // const batches = await fetchBreweryBatches(breweryId);
  // const user = await fetchBreweryUser(breweryId, session.user.id);
  // if (!user) {
  // throw new Error("User not found");
  // }
  // if (!user.brewery) throw new Error("Brewery not found");
  //   const brewery = { ...user.brewery, userId: user.userId };
  return (
    <div className="min-h-screen">
      <BatchTableToolbar id={breweryId} />
      <BatchTableContainer id={breweryId} />
    </div>
  );
}
