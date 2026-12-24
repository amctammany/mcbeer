"use server";
import { prisma } from "@/lib/prisma";
import { RecipeFolderType, RecipeType } from "@/types/Recipe";
import { cacheTag } from "next/cache";
import { cache } from "react";
export const getRecipeFolderAtLocation = async ({
  path,
  breweryId,
  // path: string | string[] = [],breweryId
}: {
  path: string | string[];
  breweryId: string;
}) => {
  // "use cache";
  const pathname = Array.isArray(path) ? path.join("/") : path;
  // cacheTag("recipes");
  const folder = await prisma.recipeFolder.findFirst({
    where: {
      breweryId,
      pathname,
    },
    select: {
      // children: true,
      name: true,
      breweryId: true,
      id: true,
      pathname: true,
      recipeFolders: {
        select: {
          name: true,
          pathname: true,
          recipes: {
            select: {
              id: true,
              name: true,
              recipeFolderId: true,
            },
          },
        },
      },
      recipes: {
        select: {
          id: true,
          name: true,
          recipeFolderId: true,
          styleIdentifier: true,
        },
      },
    },
  });
  return folder as RecipeFolderType;
};
export const getBreweryFolders = async (breweryId: string) => {
  const folders = await prisma.recipeFolder.findMany({ where: { breweryId } });
  return folders as RecipeFolderType[];
};
export const getRecipes = async (args: any = {}) => {
  "use cache";
  cacheTag("recipes");
  const recipes = (await prisma.recipe.findMany(args)) as RecipeType[];
  return recipes;
};

export const getRecipe = async (id: string) => {
  const recipe = await prisma.recipe.findFirst({
    where: { id },
    include: {
      WaterProfile: true,
      MashProfile: { select: { id: true, name: true, steps: true } },
      FermentationProfile: { select: { id: true, name: true, steps: true } },
      fermentableIngredients: {
        select: {
          id: true,
          recipeId: true,
          fermentable: {
            select: { name: true, color: true, potential: true },
          },
          fermentableId: true,
          color: true,
          amount: true,
          amountType: true,
          usage: true,
          potential: true,
        },
      },
      yeastIngredients: {
        select: {
          id: true,
          recipeId: true,
          yeast: { select: { name: true, attenuation: true } },
          yeastId: true,
          attenuation: true,
          amount: true,
          amountType: true,
        },
      },
      hopIngredients: {
        select: {
          id: true,
          recipeId: true,
          hop: { select: { name: true, alpha: true } },
          type: true,
          hopId: true,
          alpha: true,
          usage: true,
          amountType: true,
          amount: true,
          durationType: true,
          duration: true,
        },
      },
      EquipmentProfile: true,
      style: true,
      owner: true,
      brewery: true,
      recipeFolder: true,
    },
  });
  if (!recipe) return null;
  return {
    ...recipe,
    mashSteps: recipe?.MashProfile?.steps ?? [],
    fermentationSteps: recipe?.FermentationProfile?.steps ?? [],
  } as RecipeType;
};
