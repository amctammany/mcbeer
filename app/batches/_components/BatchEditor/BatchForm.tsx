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

        <TextField label="Recipe Name" disabled {...register("recipe.name")} />
        <RecipeSelect
          name="recipeId"
          value={src?.recipeId}
          folders={_folders}
        />
        <SelectField
          includeBlank
          label="Vessel"
          {...register("vesselId")}
          options={vesselOptions}
        />
        <TextField label="Date" type="date" {...register("startDate")} />
        <TextAreaField label="Notes" {...register("notes")} />
      </Section>
    </div>
  );
}
