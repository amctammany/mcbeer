import {
  BrewEventInputType,
  BrewEventType,
  BrewScheduleType,
  ExtendedBrewScheduleType,
} from "@/types/Brewery";
import React from "react";
import { EventForm, EventFormContainer } from "./EventForm";
import EventEditorToolbar from "./EventEditorToolbar";

export type EventEditorProps = {
  schedule: ExtendedBrewScheduleType;
  src?: BrewEventInputType;
  action: any;
};
export default function EventEditor({
  schedule,
  src,
  action,
}: EventEditorProps) {
  return (
    <div>
      <EventFormContainer
        src={src}
        action={action}
        toolbar={<EventEditorToolbar src={src} />}
      >
        <EventForm src={src} schedule={schedule} />
      </EventFormContainer>
    </div>
  );
}
