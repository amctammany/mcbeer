"use client";
import { Form } from "@/components/Form/Form";
import { TextAreaField } from "@/components/Form/TextAreaField";
import Section from "@/components/Section";
import { BatchType } from "@/types/Brewery";
import React from "react";
import { useFormContext } from "react-hook-form";

export type BatchFormContainerProps<S = unknown> = {
  src: BatchType;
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
export type BatchFormProps = { src?: BatchType };
export default function BatchForm({ src }: BatchFormProps) {
  const { register, control } = useFormContext<BatchType>();

  return (
    <div className="lg:p-2 lg:gap-2 *:mb-1 *:px-2 grid  lg:grid-cols-2 lg:col-span-2 max-w-3xl mx-auto">
      <Section title="General">
        <input type="hidden" {...register("id")} />
        <input type="hidden" {...register("breweryId")} />
        <input type="hidden" {...register("recipeId")} />

        <TextAreaField label="Notes" {...register("notes")} />
      </Section>
    </div>
  );
}
