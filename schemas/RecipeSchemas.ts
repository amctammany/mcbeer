import z from "zod";
import { zfd } from "zod-form-data";
import { unitValueSchema } from "./ProfileSchemas";
import {
  FermentableIngredientUsage,
  HopIngredientUsage,
} from "@/generated/prisma/enums";
export const fermentableIngredientSchema = zfd.formData({
  id: zfd.text(z.string().optional()),
  recipeId: zfd.text(z.string().optional()),
  fermentableId: zfd.text(z.string()),
  color: unitValueSchema(z.number()),
  amount: unitValueSchema(z.number()),
  potential: unitValueSchema(z.number()),
  // potential: zfd.numeric(z.number().optional()),
  usage: z.enum(FermentableIngredientUsage),
});
export const yeastIngredientSchema = zfd.formData({
  id: zfd.text(z.string().optional()),
  recipeId: zfd.text(z.string().optional()),
  yeastId: zfd.text(z.string()),
  attenuation: unitValueSchema(z.number().min(0).max(100)),
  amount: unitValueSchema(z.number()),
});
export const hopIngredientSchema = zfd.formData({
  id: zfd.text(z.string().optional()),
  recipeId: zfd.text(z.string().optional()),
  hopId: zfd.text(z.string()),
  alpha: unitValueSchema(z.number().min(0).max(100)),
  amount: unitValueSchema(z.number()),
  duration: unitValueSchema(z.number()),
  usage: z.enum(HopIngredientUsage),
});

export const recipeFolderSchema = zfd.formData({
  id: zfd.text(z.string().optional()),
  pathname: zfd.text(),
  parentId: zfd.text(),
  breweryId: zfd.text(),
  name: zfd.text(),
});
export const newRecipeSchema = zfd.formData({
  //id: zfd.numeric(z.number()),
  id: zfd.text(z.string().optional()),
  userId: zfd.text(),
  breweryId: zfd.text(z.string().optional()),
  name: zfd.text(),
  recipeFolderId: zfd.text(),
});
export const recipeSchema = zfd.formData({
  //id: zfd.numeric(z.number()),
  id: zfd.text(z.string().optional()),
  userId: zfd.text(),
  breweryId: zfd.text(z.string().optional()),
  name: zfd.text(),
  description: zfd.text(z.string().optional()),
  forkedFrom: zfd.text(z.string().optional()),
  pathname: zfd.text(z.string().optional()),

  fermentationProfileId: zfd.text(z.string().optional()),
  ProfileId: zfd.text(z.string().optional()),
  mashProfileId: zfd.text(z.string().optional()),
  waterProfileId: zfd.text(z.string().optional()),
  styleId: zfd.numeric(z.number().optional()),
  styleIdentifier: zfd.text(z.string().optional()),
  //styleIdentifer: zfd.text(z.string().optional()),
  equipmentProfileId: zfd.text(z.string().optional()),
  boilTime: unitValueSchema(z.number().min(0).optional()),
  batchVolume: unitValueSchema(z.number().min(0).optional()),
  mashEfficiency: unitValueSchema(
    z.number().min(0).max(100).optional().default(65),
  ).optional(),
  brewEfficiency: unitValueSchema(
    z.number().min(0).max(100).optional().default(60),
  ),
  calcium: unitValueSchema(z.number()),
  magnesium: unitValueSchema(z.number()),
  chloride: unitValueSchema(z.number()),
  sulfate: unitValueSchema(z.number()),
  sodium: unitValueSchema(z.number()),
  bicarbonate: unitValueSchema(z.number()),
  /** 
  calcium: zfd.numeric(z.number().optional()),
  magnesium: zfd.numeric(z.number().optional()),
  sodium: zfd.numeric(z.number().optional()),
  chloride: zfd.numeric(z.number().optional()),
  sulfate: zfd.numeric(z.number().optional()),
  bicarbonate: zfd.numeric(z.number().optional()),
  */
  // fermentableIngredients: zfd.repeatableOfType(
  //   z.object({
  //     id: zfd.text(z.string().optional()),
  //   }),
  // ),
  // hopIngredients: zfd.repeatableOfType(
  //   z.object({
  //     id: zfd.text(z.string().optional()),
  //   }),
  // ),
  fermentableIngredients: zfd.repeatableOfType(fermentableIngredientSchema),
  hopIngredients: zfd.repeatableOfType(hopIngredientSchema),
  yeastIngredients: zfd.repeatableOfType(yeastIngredientSchema),
});
