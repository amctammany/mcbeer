import { Brewery, BreweryUser } from "@/generated/prisma/browser";
import { AmountFields, OptionalNullable } from "@/lib/utils";
import { BaseUser } from "./User";
import {
  Batch,
  BrewEvent,
  BrewSchedule,
  Vessel,
} from "@/generated/prisma/client";
import { AdjustedRecipeType, BaseRecipeType, RecipeType } from "./Recipe";

export interface BaseBreweryUserType extends OptionalNullable<BreweryUser> {}
export interface BreweryUserType extends BreweryUser {
  user: Partial<BaseUser>;
  brewery: BreweryType;
}
export interface BaseBreweryType extends Omit<
  OptionalNullable<Brewery>,
  "id" | "name"
> {
  id?: string;
  name?: string;
}

export interface BreweryInputType extends BaseBreweryType {
  vessels: BaseVesselType[];
  userId: string;
}
export interface BreweryType extends BaseBreweryType {
  users?: Partial<BreweryUserType>[];
  batches?: BaseBatchType[];
  vessels: BaseVesselType[];
  recipes?: BaseRecipeType[];
  schedule?: BaseBrewScheduleType;
}

export interface BaseVesselType extends Omit<
  OptionalNullable<Vessel>,
  "id" | "name" | "breweryId"
> {
  id?: string;
  breweryId?: string;
  name?: string;
  // brewery?: BaseBreweryType;
}
export type VesselAmountFieldNames = "volume";
export type AdjustedVesselType = AmountFields<
  BaseVesselType,
  VesselAmountFieldNames
>;
export type AdjustedBreweryType = BaseBreweryType & {
  vessels: AdjustedVesselType[];
};
export interface BaseBatchType extends Omit<
  OptionalNullable<Batch>,
  | "id"
  | "name"
  | "recipeId"
  | "breweryId"
  | "brewerId"
  | "startDate"
  | "vesselId"
> {
  id?: string;
  recipeId?: string;
  brewerId?: string;
  breweryId?: string;
  vesselId?: string;
  name?: string;
  startDate?: Date | string;
}

export interface BatchType extends BaseBatchType {
  vessel?: BaseVesselType;
  brewery?: BaseBreweryType;
  recipe?: BaseRecipeType;
}
export type BatchAmountFieldNames =
  | "og"
  | "fg"
  | "preboilGravity"
  | "preboilVolume"
  | "postboilGravity"
  | "postboilVolume"
  | "kettleTopOff"
  | "fermenterTopOff"
  | "batchSize";
export type AdjustedBatchType = AmountFields<
  BaseBatchType,
  BatchAmountFieldNames
>;
export interface ExtendedBatchType extends Omit<
  BatchType,
  "brewery" | "recipe" | "vessel"
> {
  brewery?: BreweryType;
  vessel?: BaseVesselType;
  recipe?: RecipeType;
}
export interface BaseBrewScheduleType extends Omit<
  OptionalNullable<BrewSchedule>,
  "id" | "breweryId"
> {
  id?: string;
  breweryId?: string;
}
export interface BrewScheduleType extends BaseBrewScheduleType {
  brewery?: BaseBreweryType;
  batches?: BaseBatchType[];
  brewEvents?: BaseBrewEventType[];
}
export interface ExtendedBrewScheduleType extends Omit<
  BaseBrewScheduleType,
  "brewery"
> {
  brewery?: BreweryType;
  batches?: ExtendedBatchType[];
  brewEvents?: BrewEventType[];
}
export interface BaseBrewEventType extends Omit<
  OptionalNullable<BrewEvent>,
  "id" | "startDate"
> {
  id?: string;
  startDate?: Date | string;
}

export interface BrewEventType extends BaseBrewEventType {
  schedule?: BrewScheduleType;
  batch?: BatchType;
}
export interface BrewEventInputType extends Partial<BaseBrewEventType> {
  breweryId?: string;
  brewScheduleId?: string;
}
