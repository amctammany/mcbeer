"use server";
import { reduceUnits } from "@/lib/Converter/adjustUnits";
import { prisma } from "@/lib/prisma";
import { validateSchema } from "@/lib/validateSchema";
import { unitValueSchema } from "@/schemas/ProfileSchemas";
import { BaseBatchType } from "@/types/Brewery";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import z from "zod";
import { zfd } from "zod-form-data";

const batchSchema = zfd.formData({
  id: zfd.text(z.string().optional()),
  breweryId: zfd.text(z.string().optional()),
  brewerId: zfd.text(z.string().optional()),
  recipeId: zfd.text(z.string().optional()),
  vesselId: zfd.text(z.string().optional()),
  startDate: zfd.text(z.coerce.date().optional()),
  notes: zfd.text(z.string().optional()),
  og: unitValueSchema(z.number().min(0).max(120).optional()).nullable(),
  fg: unitValueSchema(z.number().min(0).max(120).optional()).nullable(),
  mashPh: zfd.numeric(z.number().optional()),
  runoffPh: zfd.numeric(z.number().optional()),
  preboilGravity: unitValueSchema(
    z.number().min(0).max(120).optional(),
  ).nullable(),
  preboilVolume: unitValueSchema(
    z.number().min(0).max(120).optional(),
  ).nullable(),
  postboilGravity: unitValueSchema(
    z.number().min(0).max(120).optional(),
  ).nullable(),
  postboilVolume: unitValueSchema(
    z.number().min(0).max(120).optional(),
  ).nullable(),
  kettleTopOff: unitValueSchema(
    z.number().min(0).max(120).optional(),
  ).nullable(),
  fermenterTopOff: unitValueSchema(
    z.number().min(0).max(120).optional(),
  ).nullable(),
  batchSize: unitValueSchema(z.number().min(0).max(120).optional()).nullable(),
});
export async function createBatch(prev: any, formData: FormData) {
  const v = validateSchema(formData, batchSchema);
  if (v.errors) return v;
  if (!v.success) {
    return Promise.resolve(v);
  }
  const r = reduceUnits(v.data) as BaseBatchType;
  const { breweryId, brewerId, recipeId, vesselId, ...data } = r;
  const batch = await prisma.batch.create({
    data: {
      ...data,
      ...(vesselId ? { vessel: { connect: { id: vesselId } } } : {}),
      ...(brewerId ? { brewer: { connect: { id: brewerId } } } : {}),
      brewery: { connect: { id: breweryId } },
      recipe: { connect: { id: recipeId } },
    },
  });
  redirect(`/batches/${batch.id}`);
}
export async function updateBatch(prev: any, formData: FormData) {
  const v = validateSchema(formData, batchSchema);
  if (v.errors) return v;
  if (!v.success) {
    return Promise.resolve(v);
  }
  const r = reduceUnits(v.data) as BaseBatchType;
  const { id, breweryId, brewerId, recipeId, vesselId, ...data } = r;
  const batch = await prisma.batch.update({
    where: { id },
    data: {
      ...data,
      ...(vesselId ? { vessel: { connect: { id: vesselId } } } : {}),
      ...(brewerId ? { brewer: { connect: { id: brewerId } } } : {}),
      // brewery: { connect: { id: breweryId } },
      // recipe: { connect: { id: recipeId } },
    },
  });
  updateTag(`batch-${batch.id}`);
  redirect(`/batches/${batch.id}`);
}
