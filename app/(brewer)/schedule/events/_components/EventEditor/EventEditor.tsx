import { BrewEventType } from "@/types/Brewery";
import React from "react";
import { EventFormContainer } from "./EventForm";
import EventEditorToolbar from "./EventEditorToolbar";

export type EventEditorProps = {
  src?: BrewEventType;
  action: any;
};
export default function EventEditor({ src, action }: EventEditorProps) {
  return (
    <div>
      <EventFormContainer src={src} action={action}>
        <EventEditorToolbar src={src} />
        <EventForm src={src} />
      </EventFormContainer>
    </div>
  );
}
