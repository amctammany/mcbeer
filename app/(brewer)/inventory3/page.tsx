export default function InventoryPage() {
  const session = await cachedAuth();

  if (!session?.user) unauthorized();
  return <div>Inventory Page</div>;
}
