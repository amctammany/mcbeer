import IconButton from "@/components/Button/IconButton";
import Form from "@/components/Form/Form";
import { SelectField } from "@/components/Form/SelectField";
import { TextField } from "@/components/Form/TextField";
import Section from "@/components/Section";
import { BrewEventType as BrewEventTypeEnum } from "@/generated/prisma/enums";
import { BrewEventType } from "@/types/Brewery";
import { SaveIcon } from "lucide-react";
export type EventFormContainerProps = {
  children: React.ReactNode | React.ReactNode[];
  src?: BrewEventType;
  action: any;
};
export function EventFormContainer({
  children,
  action,
  src,
}: EventFormContainerProps) {
  return (
    <Form src={src} action={action}>
      {children}
    </Form>
  );
}

export type EventFormProps = {
  src?: BrewEventType;
};
export function EventForm({ src }: EventFormProps) {
  return (
    <div>
      <Section title="General">
        <TextField name="name" label="Name" />
        <SelectField name="type" label="Type" options={BrewEventTypeEnum} />
      </Section>
      <IconButton type="submit" icon={SaveIcon}>
        Save
      </IconButton>
    </div>
  );
}
