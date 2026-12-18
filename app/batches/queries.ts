import { BatchWhereInput } from "@/generated/prisma/models";
import { prisma } from "@/lib/prisma";
import { BatchType, ExtendedBatchType } from "@/types/Brewery";
import { cacheTag } from "next/cache";

export async function fetchBatch(id: string) {
  "use cache";
  cacheTag("batches", `batch-${id}`);
  const batch = await prisma.batch.findUnique({
    where: { id },
    select: {
      id: true,
      brewerId: true,
      recipeId: true,
      startDate: true,
      vesselId: true,
      breweryId: true,
      brewery: {
        select: {
          vessels: {
            select: { name: true, id: true, volume: true, type: true },
          },
        },
      },
      vessel: { select: { id: true, name: true, volume: true, type: true } },
      recipe: {
        select: {
          name: true,
        },
      },
    },
  });
  return batch as ExtendedBatchType;
}
export async function fetchBatches(args: BatchWhereInput) {
  "use cache";
  cacheTag("batches");
  const batches = await prisma.batch.findMany({
    where: args,
    select: {
      id: true,
      brewerId: true,
      recipeId: true,
      startDate: true,
      vesselId: true,
      breweryId: true,
    },
  });
  return batches as BatchType[];
}
