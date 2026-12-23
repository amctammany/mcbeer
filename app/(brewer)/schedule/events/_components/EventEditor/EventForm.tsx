"use client";
import IconButton from "@/components/Button/IconButton";
import { ComboBoxField } from "@/components/Form/ComboBoxField";
import Form from "@/components/Form/Form";
import { SelectField } from "@/components/Form/SelectField";
import { TextField } from "@/components/Form/TextField";
import Section from "@/components/Section";
import { BrewEventType as BrewEventTypeEnum } from "@/generated/prisma/enums";
import {
  BrewEventInputType,
  BrewScheduleType,
  ExtendedBrewScheduleType,
} from "@/types/Brewery";
import { SaveIcon } from "lucide-react";
import { useFormContext } from "react-hook-form";
import EventEditorToolbar from "./EventEditorToolbar";
export type EventFormContainerProps = {
  children: React.ReactNode | React.ReactNode[];
  src?: BrewEventInputType;
  action: any;
  toolbar?: any;
};
export function EventFormContainer({
  children,
  action,
  toolbar,
  src,
}: EventFormContainerProps) {
  return (
    <Form src={src} action={action} toolbar={toolbar}>
      {children}
    </Form>
  );
}

export type EventFormProps = {
  src?: BrewEventInputType;
  schedule: ExtendedBrewScheduleType;
};
export function EventForm({ src, schedule }: EventFormProps) {
  const { register, watch } = useFormContext<BrewEventInputType>();
  const watchedType = watch("type", src?.type ?? BrewEventTypeEnum.Brew);
  const vessels = Object.fromEntries(
    schedule?.brewery?.vessels.map((v) => [v.name, v.id]) ?? [["blank", ""]],
  );
  return (
    <div>
      <Section title="General">
        <input type="hidden" {...register("id")} />
        <input
          type="hidden"
          {...register("breweryId")}
          value={schedule.breweryId}
        />
        <input
          type="hidden"
          {...register("brewScheduleId")}
          value={schedule.id}
        />
        <TextField name="name" label="Name" />
        <TextField name="startDate" type="date" label="Start Date" />
        <TextField name="duration" type="number" label="Duration" />
        <SelectField
          includeBlank
          name="type"
          label="Type"
          options={BrewEventTypeEnum}
        />
        <div className={watchedType === "Brew" ? "block" : "hidden"}>
          <SelectField name="vesselId" label="Vessel" options={vessels} />
          <ComboBoxField
            name="recipeId"
            label="Recipe"
            options={(schedule?.brewery?.recipes ?? []).map((ep) => ({
              value: ep.id,
              label: ep.name,
            }))}
          />
        </div>
        <div className={watchedType === "Transfer" ? "block" : "hidden"}>
          <ComboBoxField
            name="batchId"
            label="Batch"
            options={(schedule?.brewery?.batches ?? []).map((ep) => ({
              value: ep.id,
              label: ep.name,
            }))}
          />
        </div>
      </Section>
      <IconButton type="submit" icon={SaveIcon}>
        Save
      </IconButton>
    </div>
  );
}
