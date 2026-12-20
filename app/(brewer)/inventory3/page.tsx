import { cachedAuth } from "@/lib/verifySession";
import { unauthorized } from "next/navigation";

export default async function InventoryPage() {
  const session = await cachedAuth();

  if (!session?.user) unauthorized();
  return <div>Inventory Page</div>;
}
