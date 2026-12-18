import React, { Suspense } from "react";
import { cacheLife, cacheTag } from "next/cache";
import { BatchTable } from "./BatchTable";
import { BatchTableSkeleton } from "./BatchTableSkeleton";
import { fetchBatches } from "../../queries";

export type BatchTableContainerProps = {
  id: string;
};
export default async function BatchTableContainer({
  id: breweryId,
}: BatchTableContainerProps) {
  "use cache";
  cacheLife("hours");
  cacheTag("batches");
  const batches = fetchBatches({ breweryId });
  console.log({ breweryId, batches });
  return (
    <Suspense fallback={<BatchTableSkeleton />}>
      <BatchTable src={batches} />
    </Suspense>
  );
}
