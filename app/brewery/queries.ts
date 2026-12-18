"use server";
import { prisma } from "@/lib/prisma";
import {
  BatchType,
  BreweryType,
  BreweryUserType,
  ExtendedBatchType,
} from "@/types/Brewery";
import { cacheTag } from "next/cache";

export async function fetchUserBreweries(userId: string) {
  "use cache";
  cacheTag("user-breweries");
  const users = await prisma.breweryUser.findMany({
    where: { userId },
    include: {
      brewery: {
        select: {
          id: true,
          name: true,
          description: true,
          address: true,
          city: true,
          state: true,
          country: true,
        },
      },
    },
  });
  return users.map((user) => user.brewery as BreweryType);
}
export async function fetchBrewery(breweryId: string) {
  "use cache";
  cacheTag("breweries", `brewery-${breweryId}`);

  const brewery = await prisma.brewery.findUnique({
    where: { id: breweryId },
    select: {
      id: true,
      name: true,
      description: true,
      address: true,
      city: true,
      state: true,
      country: true,
      vessels: {
        select: {
          id: true,
          name: true,
          volume: true,
          type: true,
          breweryId: true,
        },
      },
    },
  });
  return brewery as BreweryType;
}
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
export async function fetchBreweryBatches(breweryId?: string) {
  "use cache";
  cacheTag("batches");
  if (!breweryId) {
    return [];
  }
  const batches = await prisma.batch.findMany({
    where: { breweryId },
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
export async function fetchBreweryUser(breweryId: string, userId: string) {
  const breweryUser = await prisma.breweryUser.findUnique({
    where: { breweryUserId: { userId, breweryId } },
    include: {
      brewery: {
        select: {
          id: true,
          name: true,
          description: true,
          address: true,
          city: true,
          state: true,
          country: true,
          vessels: {
            select: {
              id: true,
              name: true,
              volume: true,
              type: true,
              breweryId: true,
            },
          },
        },
      },
    },
  });
  return breweryUser as BreweryUserType;
}
