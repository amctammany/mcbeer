import {
  BrewEventFindManyArgs,
  BrewEventWhereInput,
} from "@/generated/prisma/models";
import { prisma } from "@/lib/prisma";
import { formatForInput } from "@/lib/utils";
import {
  BrewEventType,
  BrewScheduleType,
  ExtendedBrewScheduleType,
} from "@/types/Brewery";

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

export async function fetchEvent(id: string) {
  const r = await prisma.brewEvent.findUnique({
    where: { id },
    include: {
      batch: { include: { recipe: true } },
    },
  });
  if (!r) return null;
  const { startDate, ...rest } = r;
  const event = {
    startDate: formatForInput(startDate),
    ...rest,
  };

  return event as BrewEventType;
}

export async function fetchEvents(args: BrewEventWhereInput) {
  const events = await prisma.brewEvent.findMany({
    where: args,
    include: {
      batch: { include: { recipe: true } },
    },
  });
  return events.map((event) => {
    const { startDate, ...rest } = event;
    return {
      startDate: formatForInput(startDate),
      ...rest,
    } as BrewEventType;
  });
}
