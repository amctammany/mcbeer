import { getPreferences } from "@/app/admin/queries";
import BatchDisplay from "@/app/(brewer)/batches/_components/BatchDisplay/BatchDisplay";
import BatchDisplayToolbar from "@/app/(brewer)/batches/_components/BatchDisplay/BatchDisplayToolbar";
import { adjustUnits } from "@/lib/Converter/adjustUnits";
import { BatchMask } from "@/lib/Converter/Masks";
import { fetchBatch } from "../queries";

export type BatchDisplayPageProps = {
  params: Promise<{ id: string }>;
};
export default async function BatchDisplayPage({
  params,
}: BatchDisplayPageProps) {
  const { id } = await params;
  const prefs = await getPreferences();
  const batch = await fetchBatch(id);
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
