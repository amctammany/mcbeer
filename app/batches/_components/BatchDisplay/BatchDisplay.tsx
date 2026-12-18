import { AmountProp } from "@/components/Prop/AmountProp";
import Prop from "@/components/Prop/Prop";
import Section from "@/components/Section";
import { BatchType } from "@/types/Brewery";
import React from "react";

export type BatchDisplayProps = { src?: BatchType };
export default function BatchDisplay({ src }: BatchDisplayProps) {
  return (
    <div>
      <Section title="General">
        <Prop label="Batch ID" value={src?.id} />
        <Prop label="Brewery ID" value={src?.breweryId} />
        <Prop label="Brewer ID" value={src?.brewerId} />
        <Prop label="Recipe ID" value={src?.recipeId} />
        <Prop label="Vessel Name" value={src?.vessel?.name} />
        <AmountProp label="Vessel Size" value={src?.vessel?.volume} />
      </Section>
      <Section title="JSON">{JSON.stringify(src, null, 2)}</Section>
    </div>
  );
}
