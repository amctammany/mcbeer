import { BatchWhereInput } from "@/generated/prisma/models";
import { prisma } from "@/lib/prisma";
import { formatForInput } from "@/lib/utils";
import { BatchType, ExtendedBatchType } from "@/types/Brewery";
import { cacheTag } from "next/cache";

export async function fetchBatch(id: string) {
  "use cache";
  cacheTag("batches", `batch-${id}`);
  const b = (await prisma.batch.findUnique({
    where: { id },
    include: {
      vessel: true,
      recipe: true,
      brewery: {
        include: {
          vessels: true,
        },
      },
    },
    /**
     * 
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
     */
  })) as BatchType;
  const { startDate, ...rest } = b;
  const batch = {
    ...rest,
    startDate: formatForInput(startDate),
  };
  return batch as ExtendedBatchType;
}
export async function fetchBatches(args: BatchWhereInput) {
  "use cache";
  cacheTag("batches");
  const batches = await prisma.batch.findMany({
    where: args,
    include: {
      vessel: true,
      recipe: true,
    },
    /**
    select: {
      id: true,
      brewerId: true,
      recipeId: true,
      startDate: true,
      vesselId: true,
      breweryId: true,
    },
     * 
     */
  });
  return batches as BatchType[];
}
