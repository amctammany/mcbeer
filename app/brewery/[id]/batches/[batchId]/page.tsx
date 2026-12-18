import BatchDisplay from "@/app/brewery/_components/BatchDisplay/BatchDisplay";
import BatchDisplayToolbar from "@/app/brewery/_components/BatchDisplay/BatchDisplayToolbar";
import { fetchBatch } from "@/app/brewery/queries";

export type BatchDisplayPageProps = {
  params: Promise<{ id: string; batchId: string }>;
};
export default async function BatchDisplayPage({
  params,
}: BatchDisplayPageProps) {
  const { id: breweryId, batchId } = await params;
  const batch = await fetchBatch(batchId);
  return (
    <div>
      <BatchDisplayToolbar src={batch} />
      <BatchDisplay src={batch} />
    </div>
  );
}
