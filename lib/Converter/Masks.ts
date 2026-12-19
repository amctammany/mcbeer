import {
  AdjustedFermentationProfileType,
  AdjustedMashProfileType,
  EquipmentProfileType,
  MashProfileType,
  MashStepType,
  WaterProfileType,
} from "@/types/Profile";
import { UnitMaskType } from "./adjustUnits";
import {
  FermentableType,
  HopSensoryInputType,
  HopType,
  YeastType,
} from "@/types/Ingredient";
import { FieldPath, FieldValues, Path } from "react-hook-form";
import {
  BaseFermentableIngredientType,
  BaseHopIngredientType,
  BaseYeastIngredientType,
  RecipeType,
} from "@/types/Recipe";
import {
  BaseBatchType,
  BaseVesselType,
  BatchType,
  BreweryType,
} from "@/types/Brewery";

export const VesselMask: UnitMaskType<Partial<BaseVesselType>> = {
  volume: "volume",
};
export const BreweryMask: UnitMaskType<Partial<BreweryType>> = {
  vessels: VesselMask,
};
export const EquipmentProfileMask: UnitMaskType<Partial<EquipmentProfileType>> =
  {
    boilTime: "time",
    brewEfficiency: "percent",
    mashEfficiency: "percent",
    batchVolume: "volume",
    boilVolume: "volume",
    preboilVolume: "volume",
    trubLoss: "volume",
    mashLoss: "volume",
    fermenterLoss: "volume",
    fermenterTopOff: "volume",
  };
export const MashStepMask: UnitMaskType<Partial<MashStepType>> = {
  temperature: "temperature",
  time: "time",
  rampTime: "time",
};
export const MashProfileMask: UnitMaskType<Partial<AdjustedMashProfileType>> = {
  grainTemp: "temperature",
  mashTunTemp: "temperature",
  spargeTemp: "temperature",
  steps: MashStepMask,
};
export const FermentationStepMask: UnitMaskType<Partial<MashStepType>> = {
  temperature: "temperature",
  time: ["time", "days"],
  rampTime: ["time", "days"],
};
export const FermentationProfileMask: UnitMaskType<
  Partial<AdjustedFermentationProfileType> & {
    "steps.temperature": "temperature";
    "steps.time": ["time", "days"];
    "steps.rampTime": ["time", "days"];
  }
> = {
  steps: FermentationStepMask,
  // "steps.temperature": "temperature",
  // "steps.time": ["time", "days"],
  // "steps.rampTime": ["time", "days"],
};
export const FermentableIngredientMask: UnitMaskType<
  Partial<BaseFermentableIngredientType>
> = {
  amount: ["mass", "Lb"],
  color: "color",
  potential: "gravity",
};
export const YeastIngredientMask: UnitMaskType<
  Partial<BaseYeastIngredientType>
> = {
  amount: ["mass", "g"],

  attenuation: ["percent", "percent"],
};
export const HopIngredientMask: UnitMaskType<Partial<BaseHopIngredientType>> = {
  amount: ["mass", "Oz"],
  duration: "time",
  alpha: ["percent", "percent"],
};
export const WaterProfileMask: UnitMaskType<Partial<WaterProfileType>> = {
  calcium: "concentration",
  magnesium: "concentration",
  chloride: "concentration",
  bicarbonate: "concentration",
  sulfate: "concentration",
  sodium: "concentration",
};

export const RecipeMask: UnitMaskType<Partial<RecipeType>> = {
  boilTime: "time",
  batchVolume: "volume",
  brewEfficiency: "percent",
  mashEfficiency: "percent",
  boilVolume: "volume",
  preboilVolume: "volume",
  trubLoss: "volume",
  mashLoss: "volume",
  fermenterLoss: "volume",
  calcium: "concentration",
  magnesium: "concentration",
  chloride: "concentration",
  bicarbonate: "concentration",
  sulfate: "concentration",
  sodium: "concentration",

  fermentationSteps: FermentationStepMask,
  mashSteps: MashStepMask,
  FermentationProfile: FermentationProfileMask,
  WaterProfile: WaterProfileMask,
  MashProfile: MashProfileMask,
  yeastIngredients: YeastIngredientMask,
  hopIngredients: HopIngredientMask,
  fermentableIngredients: FermentableIngredientMask,
};
export const FermentableMask: UnitMaskType<Partial<FermentableType>> = {
  maxUsage: ["percent", "percent"],
  protein: ["percent", "percent"],
  friability: ["percent", "percent"],
  yield: ["percent", "percent"],
  power: ["percent", "percent"],
  potential: ["gravity", "PPG"],
  coarseFineDiff: ["percent", "percent"],
  moisture: ["percent", "percent"],
  color: "color",
};

export const HopSensoryPanelMask: UnitMaskType<Partial<HopSensoryInputType>> =
  {};
export const HopMask: UnitMaskType<Partial<HopType>> = {
  alpha: ["percent", "percent"],
  beta: ["percent", "percent"],
  humulene: ["percent", "percent"],
  bPinene: ["percent", "percent"],
  myrcene: ["percent", "percent"],
  caryophyllene: ["percent", "percent"],
  farnesene: ["percent", "percent"],
  linalool: ["percent", "percent"],
  geraniol: ["percent", "percent"],
  cohumulone: ["percent", "percent"],
  alphaLow: ["percent", "percent"],
  alphaHigh: ["percent", "percent"],
  betaLow: ["percent", "percent"],
  betaHigh: ["percent", "percent"],
  humuleneLow: ["percent", "percent"],
  humuleneHigh: ["percent", "percent"],
  bPineneLow: ["percent", "percent"],
  bPineneHigh: ["percent", "percent"],
  myrceneLow: ["percent", "percent"],
  myrceneHigh: ["percent", "percent"],
  caryophylleneLow: ["percent", "percent"],
  caryophylleneHigh: ["percent", "percent"],
  farneseneLow: ["percent", "percent"],
  farneseneHigh: ["percent", "percent"],
  linaloolLow: ["percent", "percent"],
  linaloolHigh: ["percent", "percent"],
  geraniolLow: ["percent", "percent"],
  geraniolHigh: ["percent", "percent"],
  cohumuloneLow: ["percent", "percent"],
  cohumuloneHigh: ["percent", "percent"],
  totalOil: ["percent", "percent"],
  totalOilLow: ["percent", "percent"],
  totalOilHigh: ["percent", "percent"],
};
export const YeastMask: UnitMaskType<Partial<YeastType>> = {
  tolerance: ["percent", "percent"],
  attenuation: ["percent", "percent"],
  attenuationRange: ["percent", "percent"],
  attenuationLow: ["percent", "percent"],
  attenuationHigh: ["percent", "percent"],
  tempRange: "temperature",
  tempLow: "temperature",
  tempHigh: "temperature",
};
/**import { MashProfile, MashStep } from "@prisma/client";
import { FermentableType, HopType, YeastType } from "@/types/Ingredient";

*/

export function getInMask<T extends FieldValues>(
  mask: UnitMaskType<T>,
  path: FieldPath<T>,
) {
  const crumbs = path.split(".");
  const res = crumbs.reduce((acc, p) => {
    if (!Number.isNaN(parseInt(p))) return acc;
    return acc[p];
  }, mask as any);
  return res;
}
export const BatchMask: UnitMaskType<Partial<BatchType>> = {
  vessel: VesselMask,
  recipe: RecipeMask,
  og: "gravity",
  fg: "gravity",
  preboilGravity: "gravity",
  preboilVolume: "volume",
  postboilGravity: "gravity",
  postboilVolume: "volume",
  kettleTopOff: "volume",
  fermenterTopOff: "volume",
  batchSize: "volume",
};
