import React, { Suspense } from "react";
import { cacheLife, cacheTag } from "next/cache";
import { BatchTable } from "./BatchTable";
import { fetchBreweryBatches } from "../../queries";
import { BatchTableSkeleton } from "./BatchTableSkeleton";

export default async function BreweryBatchTableContainer() {
  "use cache";
  cacheLife("hours");
  cacheTag("batches");
  const batches = fetchBreweryBatches();

  return (
    <Suspense fallback={<BatchTableSkeleton />}>
      <BatchTable src={batches} />
    </Suspense>
  );
}
