import {
  ExtendedHopIngredientType,
  ExtendedRecipeType,
  RecipeType,
} from "@/types/Recipe";
import { precisionRound } from "../utils";
import { convertUnit, convertUnitRaw } from "../Converter/adjustUnits";

export function calculateSRM(recipe: ExtendedRecipeType): number {
  const batchVolume = convertUnitRaw(recipe.batchVolume ?? 1, "L", "gal");
  const mcu =
    (recipe.fermentableIngredients ?? []).reduce((acc, ing) => {
      // console.log(acc, ing);
      const amt = convertUnitRaw(ing.amount ?? 0, "g", "Lb");
      const c = (ing.color ?? 1) * amt;
      return acc + c;
    }, 0) / batchVolume;
  const srm = 1.4922 * Math.pow(mcu, 0.6859);
  return precisionRound(srm, 3);
}

export function calculateGravityPoints(recipe: ExtendedRecipeType): number {
  const batchVolume = convertUnitRaw(recipe.batchVolume ?? 1, "L", "gal");
  const gravPoints = (recipe.fermentableIngredients ?? []).reduce(
    (acc, ing) => {
      const amount = convertUnitRaw(ing.amount, "g", "Lb");
      const potential = ((ing.potential ?? 1) - 1) * 1000;
      const gp = ((amount ?? 1)! * potential) / batchVolume;
      // console.log({ ing, potential, gp });
      return acc + gp;
    },
    0,
  );
  return gravPoints;
}
export function calculateOG(recipe: ExtendedRecipeType): number {
  const gravPoints = calculateGravityPoints(recipe);
  const gravity = gravPoints * (recipe.brewEfficiency ?? 0.72);
  const res = 1 + gravity / 1000;
  // console.log({ batchVolume, gravPoints, gravity, res });
  return precisionRound(res, 3);
}
export function calculateFG(recipe: ExtendedRecipeType, og: number): number {
  const attenuation =
    (recipe.yeastIngredients ?? []).reduce((acc, yeast) => {
      return acc + (yeast.attenuation ?? 1);
    }, 0) / (recipe.yeastIngredients?.length ?? 1);
  const fg =
    1 + (og - 1) * (1 - (recipe.yeastIngredients?.length ? attenuation : 0.78));
  return precisionRound(fg, 3);
}
export function calculateABV(og: number, fg: number): number {
  const abv = (og - fg) * 131.25;
  return precisionRound(abv, 2);
}
export function calculateIBU(
  hop: ExtendedHopIngredientType,
  og: number,
  batchVolume: number,
): number {
  // const amount = convertUnitRaw(hop.amount ?? 0, "g", "Oz");
  const utilization =
    (1.65 * Math.pow(0.000125, og - 1) * (1 - Math.exp(-0.04 * hop.duration))) /
    4.15;
  const ibu =
    ((hop.alpha ?? 0) * hop.amount * utilization * 1000) / (batchVolume ?? 1);
  /**
    console.log({
      hop,
      hopAmt: hop.amount,
      // amount,
      utilization,
      ibu,
      duration: hop.duration,
      alpha: hop.alpha,
      og,
    });
     * 
     */
  return ibu;
}
export function calculateIBUMap(
  recipe: ExtendedRecipeType,
  _og?: number,
): Record<string, number> {
  const og = _og ?? calculateOG(recipe);
  const ibuMap = (recipe.hopIngredients ?? []).reduce<Record<string, number>>(
    (acc, hop) => {
      acc[hop.id] = calculateIBU(hop, og, recipe.batchVolume ?? 1);
      return acc;
    },
    {},
  );
  // const ibus = (recipe.hopIngredients ?? []).reduce((acc, hop) => {
  // return acc + calculateIBU(hop, og, recipe.batchVolume ?? 1);
  // }, 0);
  return ibuMap;
  // return precisionRound(ibus, 2);
}
export function calculateIBUs(
  recipe: ExtendedRecipeType,
  _og?: number,
): number {
  const og = _og ?? calculateOG(recipe);
  const ibuMap = calculateIBUMap(recipe, og); // const ibus = (recipe.hopIngredients ?? []).reduce((acc, hop) => {
  // return acc + calculateIBU(hop, og, recipe.batchVolume ?? 1);
  // }, 0);
  const ibus = Object.values(ibuMap).reduce((acc, ibu) => acc + ibu, 0);
  return precisionRound(ibus, 2);
}
export function calculateVitals(recipe: ExtendedRecipeType) {
  const OG = calculateOG(recipe);
  const FG = calculateFG(recipe, OG);
  const SRM = calculateSRM(recipe);
  const ABV = calculateABV(OG, FG);
  const IBUMap = calculateIBUMap(recipe, OG);
  const ibus = Object.values(IBUMap).reduce((acc, ibu) => acc + ibu, 0);
  //   return parseFloat(gravity.toFixed(2));
  return {
    OG,
    FG,
    SRM,
    ABV,
    IBUs: precisionRound(ibus, 2),
    IBUMap,
  };
}
export function calculateStats(recipe: ExtendedRecipeType) {
  const vitals = calculateVitals(recipe);
  const attenuation = (vitals.OG - vitals.FG) / (vitals.OG - 1);
  const gravityPoints = calculateGravityPoints(recipe);
  return {
    ...vitals,
    attenuation,
  };
}

export type VitalsType = ReturnType<typeof calculateVitals>;
