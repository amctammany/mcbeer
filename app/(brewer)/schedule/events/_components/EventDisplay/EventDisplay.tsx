import Prop from "@/components/Prop/Prop";
import Section from "@/components/Section";
import { BrewEventType } from "@/types/Brewery";
import React from "react";

export type EventDisplayProps = {
  src: BrewEventType;
};
export default function EventDisplay({ src }: EventDisplayProps) {
  return (
    <div>
      <Section title="Event Details">
        <Prop label="Name" value={src.name} />
        <Prop label="Type" value={src.type} />
        <Prop
          label="Start Date"
          value={
            typeof src.startDate === "string"
              ? src.startDate
              : src.startDate?.toLocaleDateString()
          }
        />
        <Prop label="Duration" value={src.duration} />
      </Section>
      <Section title="Batch Details">
        <Prop label="Batch Name" value={src.batchId} />
      </Section>
    </div>
  );
}
