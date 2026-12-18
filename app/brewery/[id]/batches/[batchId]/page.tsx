import { getPreferences } from "@/app/admin/queries";
import BatchDisplay from "@/app/brewery/_components/BatchDisplay/BatchDisplay";
import BatchDisplayToolbar from "@/app/brewery/_components/BatchDisplay/BatchDisplayToolbar";
import { fetchBatch } from "@/app/brewery/queries";
import { adjustUnits } from "@/lib/Converter/adjustUnits";
import { BatchMask } from "@/lib/Converter/Masks";

export type BatchDisplayPageProps = {
  params: Promise<{ id: string; batchId: string }>;
};
export default async function BatchDisplayPage({
  params,
}: BatchDisplayPageProps) {
  const { id: breweryId, batchId } = await params;
  const prefs = await getPreferences();
  const batch = await fetchBatch(batchId);
  const adjusted = adjustUnits({
    src: batch,
    prefs,
    mask: BatchMask,
    inline: false,
    precision: 4,
    dir: true,
  });

  return (
    <div>
      <BatchDisplayToolbar src={batch} />
      <BatchDisplay src={adjusted} />
    </div>
  );
}
