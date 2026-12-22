import { prisma } from "@/lib/prisma";
import { BrewScheduleType, ExtendedBrewScheduleType } from "@/types/Brewery";

export async function getBrewSchedule(breweryId: string) {
  const schedule = await prisma.brewSchedule.findUnique({
    where: {
      breweryId,
    },
    include: {
      brewEvents: {
        include: {
          batch: true,
          vessel: true,
          brewer: true,
        },
      },
      brewery: {
        include: {
          vessels: true,
          recipes: true,
          batches: {
            include: {
              recipe: true,
            },
          },
        },
      },
    },
  });
  if (!schedule) {
    const createdSchedule = await prisma.brewSchedule.create({
      data: {
        breweryId,
      },
      include: {
        brewEvents: true,
        brewery: {
          include: {
            vessels: true,
          },
        },
      },
    });
    return createdSchedule as ExtendedBrewScheduleType;
  }
  return schedule as ExtendedBrewScheduleType;
}
