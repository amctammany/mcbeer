import { CharacteristicAroma } from "@/generated/prisma/client";
import {
  CharacteristicAromaFindManyArgs,
  HopFindManyArgs,
} from "@/generated/prisma/models";
import { prisma } from "@/lib/prisma";
import { HopSensoryPanelType, HopType } from "@/types/Ingredient";
import { cacheTag } from "next/cache";
export const getHopNames = async () => {
  "use cache";
  cacheTag("hops");
  const hops = await prisma.hop.findMany({
    select: {
      id: true,
      name: true,
      slug: true,
    },
  });
  const names = hops.map(({ name, slug }) => ({ label: name, value: slug }));
  return names;
};
export const getHops = async (args: HopFindManyArgs = {}) => {
  "use cache";
  cacheTag("hops");
  const hops = await prisma.hop.findMany(args);
  return hops as HopType[];
};

export const getHop = async (slug: string) => {
  const hop = await prisma.hop.findFirst({
    where: { slug },
    include: {
      hopSensoryPanels: {
        select: {
          source: true,
          citrus: true,
          floral: true,
          melon: true,
          earthy: true,
          fruity: true,
          pomme: true,
          menthol: true,
          sweetAromatic: true,
          vegetal: true,
          grassy: true,
          dank: true,
          offFlavors: true,
          driedFruit: true,
          onionGarlic: true,
          herbal: true,
          berry: true,
          stoneFruit: true,
          spicy: true,
          tropical: true,
          woody: true,
          id: true,
          userId: true,
        },
      },
      substitutes: {
        select: { name: true, id: true, slug: true, alpha: true },
      },
    },
  });
  return {
    alphaRange: [hop?.alphaLow, hop?.alphaHigh].map((n) => (n ?? 0) * 100),
    betaRange: [hop?.betaLow, hop?.betaHigh].map((n) => (n ?? 0) * 100),

    cohumuloneRange: [hop?.cohumuloneLow, hop?.cohumuloneHigh].map(
      (n) => (n ?? 0) * 100,
    ),
    totalOilRange: [hop?.totalOilLow, hop?.totalOilHigh].map(
      (n) => (n ?? 0) * 1,
    ),
    farneseneRange: [hop?.farneseneLow, hop?.farneseneHigh].map(
      (n) => (n ?? 0) * 100,
    ),
    bPineneRange: [hop?.bPineneLow, hop?.bPineneHigh].map(
      (n) => (n ?? 0) * 100,
    ),
    linaloolRange: [hop?.linaloolLow, hop?.linaloolHigh].map(
      (n) => (n ?? 0) * 100,
    ),
    geraniolRange: [hop?.geraniolLow, hop?.geraniolHigh].map(
      (n) => (n ?? 0) * 100,
    ),
    caryophylleneRange: [hop?.caryophylleneLow, hop?.caryophylleneHigh].map(
      (n) => (n ?? 0) * 100,
    ),
    myrceneRange: [hop?.myrceneLow, hop?.myrceneHigh].map(
      (n) => (n ?? 0) * 100,
    ),
    humuleneRange: [hop?.humuleneLow, hop?.humuleneHigh].map(
      (n) => (n ?? 0) * 100,
    ),
    ...hop,
  } as HopType;
};
export const getHopSensoryPanel = async (id: string) => {
  const res = await prisma.hopSensoryPanel.findFirst({
    where: { id },
    include: {
      aromas: {
        select: {
          id: true,
          name: true,
          group: true,
        },
      },
      hop: {
        select: {
          id: true,
          slug: true,
          name: true,
        },
      },
    },
  });
  return res as HopSensoryPanelType;
};

export const getHopSensoryPanels = async ({
  userId,
  slug,
}: {
  userId: string;
  slug: string;
}) => {
  // console.log({ userId, slug });
  const res = await prisma.hopSensoryPanel.findMany({
    where: {
      userId,
      hopSlug: slug,
    },
    select: {
      id: true,
      hopSlug: true,
      createdAt: true,
      citrus: true,
      floral: true,
      melon: true,
      earthy: true,
      fruity: true,
      pomme: true,
      menthol: true,
      sweetAromatic: true,
      vegetal: true,
      grassy: true,
      dank: true,
      offFlavors: true,
      driedFruit: true,
      onionGarlic: true,
      herbal: true,
      berry: true,
      stoneFruit: true,
      spicy: true,
      tropical: true,
      woody: true,
      hop: {
        select: {
          name: true,
        },
      },
    },
  });
  return res as HopSensoryPanelType[];
};

export const getAromas = async (args: CharacteristicAromaFindManyArgs = {}) => {
  "use cache";
  cacheTag("aromas");
  const aromas = await prisma.characteristicAroma.findMany(args);
  return aromas as CharacteristicAroma[];
};
