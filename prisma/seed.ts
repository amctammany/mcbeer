import { prisma } from "../lib/prisma";
import crosby from "../data/crosby.json";
import yakima from "../data/yakima.json";
import styles from "../data/styles.json";
import hops from "../data/hops.json";
import yeasts from "../data/yeasts.json";
import grains from "../data/grains.json";
import {
  AromaGroups,
  CharacteristicAroma,
  Hop,
  HopSensoryPanel,
  HopUsage,
  StyleCategory,
  YeastFlocculation,
  YeastForm,
  YeastType,
} from "../generated/prisma/client";
import slugify from "@/lib/slugify";
import { toPercent } from "@/lib/utils";
import { HopType } from "@/types/Ingredient";
import { Averia_Gruesa_Libre } from "next/font/google";
const flavorNames: Record<string, string> = {
  Sweet: "sweetAromatic",
  sweetAromatic: "sweetAromatic",
  stoneFruit: "stoneFruit",
  "Sweet Aromatic": "sweetAromatic",
  "Stone Fruit": "stoneFruit",
  // Sweet: "sweetAromatic",
  Fruity: "stoneFruit",
};
const avg = (rs: number[]) => {
  if (!rs || rs.length === 0) return undefined;
  const sum = rs.reduce((acc, n) => acc + n, 0);
  return sum / rs.length;
};
async function yakimaSeed() {
  await prisma.characteristicAroma.deleteMany({});
  await prisma.hopSensoryPanel.deleteMany({ where: { source: "yakimachief" } });
  const o: Record<AromaGroups, string[]> = {
    Menthol: [],
    Fruity: [],
    DriedFruit: ["Date", "Dried Apricot", "Dried Fig", "Raisin"],
    Berry: ["Black Currant", "Blueberry", "Grape", "Raspberry", "Strawberry"],
    StoneFruit: ["Apricot", "Cherry", "Peach", "Plum"],
    Pomme: ["Apple", "Pear"],
    Melon: ["Canteloupe", "Cucumber", "Honeydew", "Watermelon"],
    Tropical: [
      "Banana",
      "Coconut",
      "Guava",
      "Lychee",
      "Mango",
      "Passion Fruit",
      "Pineapple",
    ],
    Citrus: ["Grapefruit", "Lemon", "Lemongrass", "Lime", "Orange"],
    Floral: ["Cherry Blossom", "Geranium", "Jasmine", "Rose", "Soapy"],
    Herbal: ["Black Tea", "Dill", "Green Tea", "Mint", "Rosemary", "Thyme"],
    Vegetal: ["Cabbage", "Celery", "Green Pepper", "Tomato Plant"],
    Grassy: ["Green Grass", "Hay"],
    Earthy: ["Barnyard", "Compost", "Geosmin", "Leather", "Mushroom", "Soil"],
    Woody: ["Cedar", "Pine", "Resinous", "Sawdust", "Tea Tree", "Tobacco"],
    Spicy: ["Anise", "Black Pepper", "Cinnamon", "Clove", "Ginger"],
    SweetAromatic: [
      "Bubblegum",
      "Caramel",
      "Chocolate",
      "Creamy",
      "Honey",
      "Vanilla",
    ],
    OnionGarlic: ["Garlic", "Green Onion", "Onion"],
    Dank: ["Cannabis"],
    OffFlavors: [
      "Burnt Rubber",
      "Cardboard",
      "Catty",
      "Cheesy",
      "Musty",
      "Plastic/Waxy",
      "Smoky",
      "Sulfur",
      "Sweaty",
    ],
    Other: [],
  };
  const characteristicAromas: Omit<CharacteristicAroma, "id">[] = Object.keys(o)
    .map((group) =>
      o[group as AromaGroups].map((name) => ({
        name: name.toLowerCase(),
        group: group as AromaGroups,
      })),
    )
    .reduce((acc, arr) => {
      return acc.concat(arr);
    }, []);
  await prisma.characteristicAroma.createMany({
    data: characteristicAromas,
  });
  return await Promise.allSettled(
    yakima.map(async ({ flavorMap, aromas, name, slug, ...data }) => {
      const flavMap = Object.entries(flavorMap).reduce(
        (acc, [k, v]) => {
          const key = flavorNames[k] ?? k.toLowerCase();
          acc[
            key as keyof Omit<
              HopSensoryPanel,
              | "id"
              | "notes"
              | "producer"
              | "createdAt"
              | "batchInfo"
              | "hopSlug"
              | "purchaseDate"
              | "lotNumber"
              | "year"
              | "userId"
            >
          ] = v;
          return acc;
        },
        {} as Record<
          keyof Omit<
            HopSensoryPanel,
            | "id"
            | "notes"
            | "producer"
            | "createdAt"
            | "purchaseDate"
            | "batchInfo"
            | "hopSlug"
            | "lotNumber"
            | "year"
            | "userId"
          >,
          number
        >,
      );
      const charAromas = await Promise.all(
        aromas.split(", ").map(async (a) => {
          const name = flavorNames[a] ?? a.toLowerCase();
          const ar = await prisma.characteristicAroma.findFirst({
            where: {
              name,
            },
          });
          // console.log({ name, a, ar });
          const res = await prisma.characteristicAroma.upsert({
            where: ar
              ? { id: ar?.id }
              : { name_group: { name, group: "Other" } },
            update: {},
            create: {
              group: "Other",
              name,
            },
          });
          return res;
        }),
      );
      const {
        alpha,
        beta,
        caryophyllene,
        cohumulone,
        farnesene,
        humulene,
        myrcene,

        alphaLow,
        alphaHigh,
        betaLow,
        betaHigh,
        cohumuloneLow,
        cohumuloneHigh,
        caryophylleneLow,
        caryophylleneHigh,
        farneseneLow,
        farneseneHigh,
        humuleneLow,
        humuleneHigh,
        myrceneLow,
        myrceneHigh,
        totalOilLow,
        totalOilHigh,
      } = data;
      const hop = {
        ...toPercent({
          // ...data,
          alpha,
          beta,
          caryophyllene,
          cohumulone,
          farnesene,
          humulene,
          myrcene,

          alphaLow,
          alphaHigh,
          betaLow,
          betaHigh,
          cohumuloneLow,
          cohumuloneHigh,
          caryophylleneLow,
          caryophylleneHigh,
          farneseneLow,
          farneseneHigh,
          humuleneLow,
          humuleneHigh,
          myrceneLow,
          myrceneHigh,
        }),
        totalOilLow,
        totalOilHigh,
      } as any;
      const existingHop = (await prisma.hop.findUnique({
        where: { slug },
      })) as HopType;
      const res =
        existingHop !== null
          ? await prisma.hop.update({
              where: {
                slug,
              },
              // include: { hopSensoryPanels: true },
              data: {
                ...data,
                ...hop,
                ...{
                  alphaLow:
                    existingHop.alphaLow! > hop.alphaLow!
                      ? hop.alphaLow
                      : existingHop.alphaLow,
                  alphaHigh:
                    existingHop.alphaHigh! < hop.alphaHigh!
                      ? hop.alphaHigh
                      : existingHop.alphaHigh,
                  betaLow:
                    existingHop.betaLow! > hop.betaLow!
                      ? hop.betaLow
                      : existingHop.betaLow,
                  betaHigh:
                    existingHop.betaHigh! < hop.betaHigh!
                      ? hop.betaHigh
                      : existingHop.betaHigh,
                  caryophylleneLow:
                    existingHop.caryophylleneLow! > hop.caryophylleneLow!
                      ? hop.caryophylleneLow
                      : existingHop.caryophylleneLow,
                  caryophylleneHigh:
                    existingHop.caryophylleneHigh! < hop.caryophylleneHigh!
                      ? hop.caryophylleneHigh
                      : existingHop.caryophylleneHigh,
                  cohumuloneLow:
                    existingHop.cohumuloneLow! > hop.cohumuloneLow!
                      ? hop.cohumuloneLow
                      : existingHop.cohumuloneLow,
                  cohumuloneHigh:
                    existingHop.cohumuloneHigh! < hop.cohumuloneHigh!
                      ? hop.cohumuloneHigh
                      : existingHop.cohumuloneHigh,
                  farneseneLow:
                    existingHop.farneseneLow! > hop.farneseneLow!
                      ? hop.farneseneLow
                      : existingHop.farneseneLow,
                  farneseneHigh:
                    existingHop.farneseneHigh! < hop.farneseneHigh!
                      ? hop.farneseneHigh
                      : existingHop.farneseneHigh,
                  humuleneLow:
                    existingHop.humuleneLow! > hop.humuleneLow!
                      ? hop.humuleneLow
                      : existingHop.humuleneLow,
                  humuleneHigh:
                    existingHop.humuleneHigh! < hop.humuleneHigh!
                      ? hop.humuleneHigh
                      : existingHop.humuleneHigh,
                  myrceneLow:
                    existingHop.myrceneLow! > hop.myrceneLow!
                      ? hop.myrceneLow
                      : existingHop.myrceneLow,
                  myrceneHigh:
                    existingHop.myrceneHigh! < hop.myrceneHigh!
                      ? hop.myrceneHigh
                      : existingHop.myrceneHigh,
                  totalOilLow:
                    existingHop.totalOilLow! > hop.totalOilLow!
                      ? hop.totalOilLow
                      : existingHop.totalOilLow,
                  totalOilHigh:
                    existingHop.totalOilHigh! < hop.totalOilHigh!
                      ? hop.totalOilHigh
                      : existingHop.totalOilHigh,
                  linaloolLow:
                    existingHop.linaloolLow! > hop.linaloolLow!
                      ? hop.linaloolLow
                      : existingHop.linaloolLow,
                  linaloolHigh:
                    existingHop.linaloolHigh! < hop.linaloolHigh!
                      ? hop.linaloolHigh
                      : existingHop.linaloolHigh,
                  geraniolLow:
                    existingHop.geraniolLow! > hop.geraniolLow!
                      ? hop.geraniolLow
                      : existingHop.geraniolLow,
                  geraniolHigh:
                    existingHop.geraniolHigh! < hop.geraniolHigh!
                      ? hop.geraniolHigh
                      : existingHop.geraniolHigh,
                  bPineneLow:
                    existingHop.bPineneLow! > hop.bPineneLow!
                      ? hop.bPineneLow
                      : existingHop.bPineneLow,
                  bPineneHigh:
                    existingHop.bPineneHigh! > hop.bPineneHigh!
                      ? hop.bPineneHigh
                      : existingHop.bPineneHigh,
                },
                // hopSensoryPanels: {
                //   // include: { aromas: true },
                //   create: {
                //     ...flavMap,
                //     source: "yakimachief",
                //     //userEmail: "yakimachief",
                //     aromas: { connect: charAromas.map(({ id }) => ({ id })) },
                //   },
                // },
                flavor: aromas,
              },
            })
          : await prisma.hop.create({
              data: {
                ...data,
                ...hop,
                name,
                slug,
                // hopSensoryPanels: {
                //   create: {
                //     ...flavMap,
                //     source: "yakimachief",
                //     aromas: { connect: charAromas.map(({ id }) => ({ id })) },
                //   },
                // },
              },
            });
      const panel = await prisma.hopSensoryPanel.create({
        data: {
          hopSlug: res.slug,
          ...flavMap,
          source: "yakimachief",
          aromas: { connect: charAromas.map(({ id }) => ({ id })) },
        },
      });
      return panel;
    }),
  );
}
async function crosbySeed() {
  const c1 = await prisma.hopSensoryPanel.deleteMany({
    where: { source: "Crosby" },
  });
  const c = await prisma.hopSensoryPanel.deleteMany({
    where: { source: "crosby" },
  });
  // console.log(c1, c);
  return await Promise.all(
    crosby.map(
      async ({
        name,
        slug,
        styles,
        pairings,
        profile,
        brandID,
        type,
        aromas,
        usage,
        alpha,
        beta,
        caryophyllene,
        cohumulone,
        farnesene,
        humulene,
        myrcene,
        alphaRange,
        betaRange,
        cohumuloneRange,
        caryophylleneRange,
        farneseneRange,
        humuleneRange,
        myrceneRange,
        totalOilRange,
        aroma,
        ...data
      }: any) => {
        const [alphaLow, alphaHigh] = alphaRange ?? [0, 0];
        const [betaLow, betaHigh] = betaRange ?? [0, 0];
        const [cohumuloneLow, cohumuloneHigh] = cohumuloneRange ?? [0, 0];
        const [caryophylleneLow, caryophylleneHigh] = caryophylleneRange ?? [
          0, 0,
        ];
        const [farneseneLow, farneseneHigh] = farneseneRange ?? [0, 0];
        const [humuleneLow, humuleneHigh] = humuleneRange ?? [0, 0];
        const [myrceneLow, myrceneHigh] = myrceneRange ?? [0, 0];
        const [totalOilLow, totalOilHigh] = totalOilRange ?? [0, 0];

        const hop = {
          ...toPercent({
            // ...data,

            alphaLow,
            alphaHigh,
            betaLow,
            betaHigh,
            cohumuloneLow,
            cohumuloneHigh,
            caryophylleneLow,
            caryophylleneHigh,
            farneseneLow,
            farneseneHigh,
            humuleneLow,
            humuleneHigh,
            myrceneLow,
            myrceneHigh,
          }),
          totalOilLow,
          totalOilHigh,
        } as any;
        const existingHop = (await prisma.hop.findFirst({
          where: { slug },
        })) as HopType;

        const res =
          existingHop !== null
            ? await prisma.hop.update({
                where: { slug },
                data: {
                  ...data,
                  ...hop,
                  // ...toPercent({
                  alphaLow:
                    existingHop.alphaLow! > hop.alphaLow!
                      ? hop.alphaLow
                      : existingHop.alphaLow,
                  alphaHigh:
                    existingHop.alphaHigh! < hop.alphaHigh!
                      ? hop.alphaHigh
                      : existingHop.alphaHigh,
                  betaLow:
                    existingHop.betaLow! > hop.betaLow!
                      ? hop.betaLow
                      : existingHop.betaLow,
                  betaHigh:
                    existingHop.betaHigh! < hop.betaHigh!
                      ? hop.betaHigh
                      : existingHop.betaHigh,
                  caryophylleneLow:
                    existingHop.caryophylleneLow! > hop.caryophylleneLow!
                      ? hop.caryophylleneLow
                      : existingHop.caryophylleneLow,
                  caryophylleneHigh:
                    existingHop.caryophylleneHigh! < hop.caryophylleneHigh!
                      ? hop.caryophylleneHigh
                      : existingHop.caryophylleneHigh,
                  cohumuloneLow:
                    existingHop.cohumuloneLow! > hop.cohumuloneLow!
                      ? hop.cohumuloneLow
                      : existingHop.cohumuloneLow,
                  cohumuloneHigh:
                    existingHop.cohumuloneHigh! < hop.cohumuloneHigh!
                      ? hop.cohumuloneHigh
                      : existingHop.cohumuloneHigh,
                  farneseneLow:
                    existingHop.farneseneLow! > hop.farneseneLow!
                      ? hop.farneseneLow
                      : existingHop.farneseneLow,
                  farneseneHigh:
                    existingHop.farneseneHigh! < hop.farneseneHigh!
                      ? hop.farneseneHigh
                      : existingHop.farneseneHigh,
                  humuleneLow:
                    existingHop.humuleneLow! > hop.humuleneLow!
                      ? hop.humuleneLow
                      : existingHop.humuleneLow,
                  humuleneHigh:
                    existingHop.humuleneHigh! < hop.humuleneHigh!
                      ? hop.humuleneHigh
                      : existingHop.humuleneHigh,
                  myrceneLow:
                    existingHop.myrceneLow! > hop.myrceneLow!
                      ? hop.myrceneLow
                      : existingHop.myrceneLow,
                  myrceneHigh:
                    existingHop.myrceneHigh! < hop.myrceneHigh!
                      ? hop.myrceneHigh
                      : existingHop.myrceneHigh,
                  totalOilLow:
                    existingHop.totalOilLow! > hop.totalOilLow!
                      ? hop.totalOilLow
                      : existingHop.totalOilLow,
                  totalOilHigh:
                    existingHop.totalOilHigh! < hop.totalOilHigh!
                      ? hop.totalOilHigh
                      : existingHop.totalOilHigh,
                  linaloolLow:
                    existingHop.linaloolLow! > hop.linaloolLow!
                      ? hop.linaloolLow
                      : existingHop.linaloolLow,
                  linaloolHigh:
                    existingHop.linaloolHigh! < hop.linaloolHigh!
                      ? hop.linaloolHigh
                      : existingHop.linaloolHigh,
                  geraniolLow:
                    existingHop.geraniolLow! > hop.geraniolLow!
                      ? hop.geraniolLow
                      : existingHop.geraniolLow,
                  geraniolHigh:
                    existingHop.geraniolHigh! < hop.geraniolHigh!
                      ? hop.geraniolHigh
                      : existingHop.geraniolHigh,
                  bPineneLow:
                    existingHop.bPineneLow! > hop.bPineneLow!
                      ? hop.bPineneLow
                      : existingHop.bPineneLow,
                  bPineneHigh:
                    existingHop.bPineneHigh! < hop.bPineneHigh!
                      ? hop.bPineneHigh
                      : existingHop.bPineneHigh,
                  // }),

                  // slug: slugify(hop.name),
                  // usage: HopUsage[usage?.toLowerCase() as HopUsage] || HopUsage.dual,
                },
              })
            : await prisma.hop.create({
                data: {
                  ...data,
                  ...hop,
                  ...toPercent({
                    alpha: alpha ?? avg(alphaRange),
                    beta: beta ?? avg(betaRange),
                    caryophyllene: caryophyllene ?? avg(caryophylleneRange),
                    cohumulone: cohumulone ?? avg(cohumuloneRange),
                    farnesene: farnesene ?? avg(farneseneRange),
                    humulene: humulene ?? avg(humuleneRange),
                    myrcene: myrcene ?? avg(myrceneRange),
                  }),
                  name,
                  slug: slugify(name),
                },
              });
        // .catch((e) => console.error({ name, slug, error: e }));
        const aromaPanel = Object.entries(
          aroma as Record<string, number>,
        ).reduce((acc, [key, value]) => {
          const k = flavorNames[key] ?? key.toLowerCase();
          return { ...acc, [k]: value / 5 };
        }, {});
        const r = await prisma.hopSensoryPanel.create({
          data: {
            hopSlug: res.slug,
            source: "crosby",
            ...aromaPanel,
          },
        });
        // console.log(r);
        return res;
      },
    ),
  );
}
async function main() {
  await prisma.style.deleteMany({});
  await prisma.recipeFolder.deleteMany({});
  await prisma.recipe.deleteMany({});
  await prisma.hopSensoryPanel.deleteMany({});
  await prisma.hopIngredient.deleteMany({});
  await prisma.fermentableIngredient.deleteMany({});
  await prisma.yeastIngredient.deleteMany({});

  await prisma.style.deleteMany({});
  await prisma.equipmentProfile.deleteMany({});
  await prisma.waterProfile.deleteMany({});
  await prisma.mashProfile.deleteMany({});
  await prisma.fermentable.deleteMany({});
  await prisma.hop.deleteMany({});
  await prisma.yeast.deleteMany({});
  console.log("Seeding database...");
  await prisma.style.createMany({
    data: styles.map(({ category, ...style }) => ({
      ...style,
      subcategoryId: parseInt(style.subcategoryId, 10),
      category: StyleCategory[category.toLowerCase() as StyleCategory],
    })),
  });
  await prisma.mashProfile.create({
    data: {
      name: "Max Fermentability",
      slug: slugify("Max Fermentability", { lower: true }),
      description: "Maximum Fermentability",
      steps: {
        createMany: { data: [{ index: 0, temperature: 152, time: 60 }] },
      },
    },
  });
  await prisma.equipmentProfile.create({
    data: {
      name: "Anvil 10.5",
      slug: slugify("Anvil 10.5", { lower: true }),
      description: "Anvil Foundry",
      boilOffRate: 0.5,
      trubLoss: 0.55,
      mashLoss: 0,
      fermenterLoss: 0.5,
      batchVolume: 4.8,
      preboilVolume: 8.5,
      boilVolume: 7.5,
      brewEfficiency: 0.7,
      mashEfficiency: 0.6,
      boilTime: 60,
    },
  });
  await prisma.equipmentProfile.create({
    data: {
      name: "Anvil 6.5",
      slug: slugify("Anvil 6.5", { lower: true }),
      description: "Anvil Foundry",
      boilOffRate: 0.35,
      trubLoss: 0.25,
      mashLoss: 0,
      fermenterLoss: 0.5,
      batchVolume: 3.4,
      preboilVolume: 55,
      boilVolume: 6.5,
      brewEfficiency: 0.4,
      mashEfficiency: 0.5,
      boilTime: 60,
    },
  });
  await prisma.waterProfile.create({
    data: {
      name: "RO",
      slug: slugify("RO", { lower: true }),
      description: "Reverse Osmosis",
      calcium: 1,
      magnesium: 0,
      sulfate: 1,
      chloride: 4,
      bicarbonate: 16,
      sodium: 8,
    },
  });
  const jb = await prisma.waterProfile.create({
    data: {
      name: "Juicy Bits",
      slug: slugify("Juicy Bits", { lower: true }),
      description: "Juicy!",
      calcium: 140,
      magnesium: 0,
      sulfate: 90,
      chloride: 175,
      bicarbonate: 0,
      sodium: 0,
      forks: {
        create: {
          //forks: [],
          name: "amctammany Juicy Bits",
          slug: slugify("amctammamy Juicy Bits", { lower: true }),
          description: "Juicy!",
          calcium: 150,
          magnesium: 0,
          sulfate: 92,
          chloride: 165,
          bicarbonate: 0,
          sodium: 0,
        },
      },
    },
  });

  await prisma.waterProfile.create({
    data: {
      name: "Good",
      slug: slugify("Good", { lower: true }),
      description: "good",
      calcium: 10,
      magnesium: 20,
      sulfate: 50,
      chloride: 100,
      bicarbonate: 6,
      sodium: 15,
    },
  });

  await prisma.fermentable.createMany({
    data: grains.map(({ maxUsage, ...grain }) => ({
      ...grain,
      ...toPercent({ maxUsage }),
      slug: slugify(grain.name, { lower: true }),
    })),
  });
  await prisma.yeast.createMany({
    data: yeasts.map(
      ({ type, form, flocculation, temp, attenuation, notes, ...yeast }) => ({
        ...yeast,
        type: YeastType[type as YeastType],
        flocculation:
          YeastFlocculation[
            flocculation?.replace(" ", "") as YeastFlocculation
          ],
        form: YeastForm[form as YeastForm],
        attenuation: attenuation / 100,
        attenuationLow: attenuation / 100,
        attenuationHigh: attenuation / 100,
        // tempLow: (temp[0] - 32) / 1.8,
        // tempHigh: (temp[1] - 32) / 1.8,
        slug: slugify(yeast.name, { lower: true }),
        tempLow: (temp[0] - 32) * 0.5556,
        tempHigh: (temp[1] - 32) * 0.5556,
        notes: notes[0],
        usage: notes[1],
      }),
    ),
  });
  await prisma.hop.createMany({
    data: hops.map(
      ({
        aromas,
        usage,
        alpha,
        alphaLow,
        alphaHigh,
        beta,
        betaLow,
        betaHigh,
        cohumulone,
        cohumuloneLow,
        cohumuloneHigh,
        caryophyllene,
        caryophylleneHigh,
        caryophylleneLow,
        geraniol,
        geraniolHigh,
        geraniolLow,
        farnesene,
        farneseneHigh,
        farneseneLow,
        humulene,
        humuleneHigh,
        humuleneLow,
        bPinene,
        bPineneHigh,
        bPineneLow,
        linalool,
        linaloolHigh,
        linaloolLow,
        myrcene,
        myrceneLow,
        myrceneHigh,
        flavorMap,
        ...hop
      }: any) => ({
        flavor: aromas,
        ...toPercent({
          alpha,
          alphaLow,
          alphaHigh,
          beta,
          betaLow,
          betaHigh,
          cohumulone,
          cohumuloneLow,
          cohumuloneHigh,
          caryophyllene,
          caryophylleneHigh,
          caryophylleneLow,
          geraniol,
          geraniolHigh,
          geraniolLow,
          farnesene,
          farneseneHigh,
          farneseneLow,
          humulene,
          humuleneHigh,
          humuleneLow,
          bPinene,
          bPineneHigh,
          bPineneLow,
          linalool,
          linaloolHigh,
          linaloolLow,
          myrcene,
          myrceneLow,
          myrceneHigh,
        }),
        ...hop,

        slug: slugify(hop.name),
        usage: HopUsage[usage?.toLowerCase() as HopUsage] || HopUsage.dual,
      }),
    ),
  });
  const allHops = await prisma.hop.findMany({
    select: {
      id: true,
      name: true,
      substitutesString: true,
    },
  });
  const hopDict = allHops.reduce(
    (acc, hop) => {
      acc[hop.name] = hop.id;
      return acc;
    },
    {} as Record<string, string>,
  );
  const promises = allHops.map((hop) => {
    const subs: string[] = [];
    const notfound: string[] = [];
    const hopsubs = hop.substitutesString.forEach((str) => {
      if (hopDict[str]) {
        subs.push(hopDict[str]);
      } else {
        notfound.push(str);
      }
    });
    //  const subs =hopsubs.filter(h => !!h)
    //  const
    return prisma.hop.update({
      where: { id: hop.id },
      data: {
        ...hop,
        substitutesString: notfound,
        substitutes: {
          connect: subs.map((s) => ({ id: s })),
        },
      },
      include: {
        substitutes: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  });
  const res = await Promise.all(promises);
  // console.log(res);
  await crosbySeed().catch((e) => console.error(e));
  await yakimaSeed().catch((e) => console.error(e));
  return res;
}

main()
  .then(async (res) => {
    // console.log(res);
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
