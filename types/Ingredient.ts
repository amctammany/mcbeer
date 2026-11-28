import {
  HopSensoryPanel,
  AromaGroups,
  Fermentable,
  Hop,
  HopInventoryItem,
  Yeast,
  CharacteristicAroma,
} from "@/generated/prisma/client";
import { AmountFields, OptionalNullable } from "@/lib/utils";
import { BaseUser } from "./User";
export type IngType = "hop" | "yeast" | "fermentable";

export interface BaseHopType extends Omit<
  OptionalNullable<Hop>,
  "id" | "userId" | "hopInventoryItems"
> {
  id?: string;
  userId?: string;
}
type B = Hop["alpha"];
export interface HopType extends BaseHopType {
  alphaRange: [number, number];
  betaRange: [number, number];
  cohumuloneRange: [number, number];
  totalOilRange: [number, number];
  farneseneRange: [number, number];
  bPineneRange: [number, number];
  linaloolRange: [number, number];
  geraniolRange: [number, number];
  caryophylleneRange: [number, number];
  myrceneRange: [number, number];
  humuleneRange: [number, number];
  owner?: Partial<BaseUser>;
  origin?: BaseHopType;
  hopInventoryItems: HopInventoryItem[];
  hopSensoryPanels?: HopSensoryPanelType[];
  substitutes?: BaseHopType[];
  forks?: BaseHopType[];
}
type HopAmountFieldNames =
  | "alpha"
  | "alphaLow"
  | "alphaHigh"
  | "beta"
  | "betaLow"
  | "betaHigh"
  | "cohumulone"
  | "cohumuloneLow"
  | "cohumuloneHigh"
  | "myrcene"
  | "myrceneLow"
  | "myrceneHigh"
  | "humulene"
  | "humuleneLow"
  | "humuleneHigh"
  | "caryophyllene"
  | "caryophylleneLow"
  | "caryophylleneHigh"
  | "totalOil"
  | "totalOilLow"
  | "totalOilHigh"
  | "farnesene"
  | "farneseneLow"
  | "farneseneHigh";
export type AdjustedHopType = AmountFields<HopType, HopAmountFieldNames>;
export interface HopSensoryInputType extends Omit<
  OptionalNullable<HopSensoryPanelType>,
  "id" | "userId" | "hopId"
> {
  id?: string;
  userId?: string;
  hopId?: string;
  aromaIds?: string[];
}

export interface HopInputType extends Omit<
  AdjustedHopType,
  "substitutesString"
> {
  substitutesString: { text: string }[];
  substitutes?: BaseHopType[];
}
export interface BaseYeastType extends Omit<
  OptionalNullable<Yeast>,
  "id" | "userId"
> {
  attenuationRange: [number, number];
  tempRange: [number, number];
  id?: string;
  userId?: string;
}
export interface YeastType extends BaseYeastType {
  owner?: Partial<BaseUser>;
  origin?: BaseYeastType;
  forks?: BaseYeastType[];
}

type YeastAmountFieldNames =
  | "attenuation"
  | "attenuationLow"
  | "attenuationHigh"
  | "tolerance"
  | "tempLow"
  | "tempHigh";
export type AdjustedYeastType = AmountFields<YeastType, YeastAmountFieldNames>;

export interface BaseFermentableType extends Omit<
  OptionalNullable<Fermentable>,
  "id" | "userId"
> {
  id?: string;
  userId?: string;
}
export interface FermentableType extends BaseFermentableType {
  owner?: Partial<BaseUser>;
  origin?: BaseFermentableType;
  forks?: BaseFermentableType[];
}
type FermentableAmountFieldNames =
  | "color"
  | "maxUsage"
  | "moisture"
  | "potential"
  | "friability"
  | "coarseFineDiff"
  | "yield"
  | "protein";
export type AdjustedFermentableType = AmountFields<
  FermentableType,
  FermentableAmountFieldNames
>;
export type HopSensoryData = {
  value?: number;
  expert?: number;
  owned?: number;
  yakimachief?: number;
  crosby?: number;
  user?: number;
  avg?: number;
};

export type HopSensoryChartData<T = HopSensoryData> = Record<
  Uncapitalize<Exclude<AromaGroups, "OffFlavors" | "Other">>,
  T
>;
export interface HopSensoryPanelType extends Omit<
  OptionalNullable<HopSensoryPanel>,
  "id" | "userId" | "hopSlug"
> {
  id?: string;
  userId: string;
  hopSlug: string;
  hop?: Partial<BaseHopType>;
  aromas: CharacteristicAroma[];
}
