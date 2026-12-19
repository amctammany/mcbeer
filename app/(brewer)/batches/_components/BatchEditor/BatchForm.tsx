"use client";
import { Form } from "@/components/Form/Form";
import { SelectField } from "@/components/Form/SelectField";
import { TextAreaField } from "@/components/Form/TextAreaField";
import { TextField } from "@/components/Form/TextField";
import Section from "@/components/Section";
import { BatchType, ExtendedBatchType } from "@/types/Brewery";
import React, { use } from "react";
import { useFormContext } from "react-hook-form";
import RecipeSelect from "./RecipeSelect";
import { RecipeFolderType } from "@/types/Recipe";
import AmountField from "@/components/Form/AmountField";

export type BatchFormContainerProps<S = unknown> = {
  src: ExtendedBatchType;
  action: (state: S, formData: FormData) => Promise<S> | S;
  children?: React.ReactNode | React.ReactNode[];
};
export function BatchFormContainer({
  src,
  action,
  children,
}: BatchFormContainerProps) {
  return (
    <Form action={action} src={src}>
      {children}
    </Form>
  );
}
export type BatchFormProps = {
  src?: ExtendedBatchType;
  folders?: Promise<RecipeFolderType[]>;
};
export default function BatchForm({ src, folders: _folders }: BatchFormProps) {
  const { register, control } = useFormContext<ExtendedBatchType>();
  const vesselOptions = src?.brewery?.vessels.reduce(
    (acc, v) => {
      if (v.name && v.id) {
        acc[v.name] = v.id;
      }
      return acc;
    },
    {} as Record<string, string>,
  );

  return (
    <div className="lg:p-2 lg:gap-2 *:mb-1 *:px-2 grid  lg:grid-cols-2 lg:col-span-2 max-w-3xl mx-auto">
      <Section title="General">
        <input type="hidden" {...register("id")} />
        <input type="hidden" {...register("breweryId")} />
        <input type="hidden" {...register("recipeId")} />

        <TextField label="Recipe Name" disabled name="recipe.name" />
        <RecipeSelect
          name="recipeId"
          value={src?.recipeId}
          folders={_folders}
        />
        <SelectField
          includeBlank
          label="Vessel"
          // {...register("vesselId")}
          name="vesselId"
          options={vesselOptions}
        />
        <TextField label="Date" type="date" name="startDate" />
        <TextAreaField label="Notes" name="notes" />
      </Section>
      <Section title="Measurements">
        <div className="grid gap-2 md:grid-cols-2 ">
          <AmountField label="OG" name="og" />
          <AmountField label="FG" name="fg" />
          <TextField label="Mash pH" type="number" name="mashPh" />
          <TextField label="Runoff pH" type="number" name="runoffPh" />
          <AmountField label="Preboil Gravity" name="preboilGravity" />
          <AmountField label="Preboil Volume" name="preboilVolume" />
          <AmountField label="Postboil Gravity" name="postboilGravity" />
          <AmountField label="Postboil Volume" name="postboilVolume" />
          <AmountField label="Kettle Top Off" name="kettleTopOff" />
          <AmountField label="Fermenter Top Off" name="fermenterTopOff" />
          <AmountField label="Batch Size" name="batchSize" />
        </div>
      </Section>
    </div>
  );
}
