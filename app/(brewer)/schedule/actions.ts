"use server";
import { BrewEventType as BrewEventTypeEnum } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";
import { validateSchema } from "@/lib/validateSchema";
import { redirect } from "next/navigation";
import z from "zod";
import { zfd } from "zod-form-data";

const schema = zfd.formData({
  brewScheduleId: zfd.text(z.string()),
  startDate: zfd.text(z.coerce.date()),
  name: zfd.text(z.string()),
  duration: zfd.numeric(z.number().min(1)),
  type: zfd.text(z.enum(BrewEventTypeEnum)),
  recipeId: zfd.text(z.string().optional()),
  batchId: zfd.text(z.string().optional()),
  vesselId: zfd.text(z.string()),
  breweryId: zfd.text(z.string()),
});
export async function createBrewEvent(prev: any, formData: FormData) {
  const v = validateSchema(formData, schema);
  if (v.errors) return v;
  if (!v.success) {
    return Promise.resolve(v);
  }
  const { recipeId, breweryId, brewScheduleId, batchId, vesselId, ...data } =
    v.data;

  const event = await prisma.brewEvent.create({
    data: {
      ...data,
      ...(recipeId
        ? {
            batch: {
              create: { recipeId, startDate: data.startDate, breweryId },
            },
          }
        : { batch: { connect: { id: batchId } } }),
      brewSchedule: { connect: { id: brewScheduleId } },
      vessel: { connect: { id: vesselId } },
    },
  });
  redirect(`/schedule/events/${event.id}`);
}
export async function updateBrewEvent(prev: any, formData: FormData) {
  const v = validateSchema(formData, schema);
  console.log(v.data);
  if (v.errors) {
    console.log("updateBrewEvent", v);
    return v;
  }
  if (!v.success) {
    return Promise.resolve(v);
  }

  const event = await prisma.brewEvent.update({
    where: { id: prev.id },
    data: v.data,
  });
  redirect(`/schedule/events/${event.id}`);
}
