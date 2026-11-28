"use client";
import {
  CharacteristicAroma,
  EquipmentProfile,
  Style,
} from "@/generated/prisma/client";
import { FermentableType, HopType, YeastType } from "@/types/Ingredient";
import {
  EquipmentProfileType,
  FermentationProfileType,
  MashProfileType,
  WaterProfileType,
} from "@/types/Profile";
import { createContext } from "react";
import { FieldValues } from "react-hook-form";
export type IngredientStoreType = {
  hopPromise: Promise<HopType[]>;
  stylePromise: Promise<Style[]>;
  fermentationPromise: Promise<FermentationProfileType[]>;
  equipPromise: Promise<EquipmentProfileType[]>;
  mashPromise: Promise<MashProfileType[]>;
  waterPromise: Promise<WaterProfileType[]>;
  fermentablePromise: Promise<FermentableType[]>;
  yeastPromise: Promise<YeastType[]>;
  aromasPromise: Promise<CharacteristicAroma[]>;
};
export type IngredientContextType = {
  store: IngredientStoreType;
};
export const IngredientContext = createContext<IngredientStoreType>({
  aromasPromise: Promise.resolve([] as CharacteristicAroma[]),
  hopPromise: Promise.resolve([] as HopType[]),
  mashPromise: Promise.resolve([] as MashProfileType[]),
  stylePromise: Promise.resolve([] as Style[]),
  fermentationPromise: Promise.resolve([] as FermentationProfileType[]),
  equipPromise: Promise.resolve([] as EquipmentProfileType[]),
  waterPromise: Promise.resolve([] as WaterProfileType[]),
  fermentablePromise: Promise.resolve([] as FermentableType[]),
  yeastPromise: Promise.resolve([] as YeastType[]),
});
