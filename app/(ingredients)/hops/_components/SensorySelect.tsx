import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import clsx from "clsx";

export type SensorySelectProps = {
  currentPanelId?: string;
  className?: string;
  orientation?: "horizontal" | "vertical" | "responsive";
  onValueChange?: any;
  // items: Record<string, { label: string; value: string | number }>[];
  items: { label: string | number; value: string | number }[];
};
export const SensorySelect = ({
  orientation = "horizontal",
  currentPanelId,
  onValueChange,
  className,
  items,
}: SensorySelectProps) => {
  return (
    <Field orientation={orientation} className={clsx("", className)}>
      <FieldLabel>Current Sensory Panel</FieldLabel>
      <Select
        // name={name}
        value={currentPanelId ?? ""}
        onValueChange={onValueChange}
        items={items}
      >
        <SelectTrigger
          // id={id}
          // aria-invalid={fieldState.invalid}
          // aria-label={field.value}
          className="min-w-30  grow"
        >
          <SelectValue placeholder="Select Sensory Panel" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={undefined} />
          {items.map(({ label, value }) => (
            <SelectItem key={label} value={value as any}>
              <div className=" grow text-center">{label as any}</div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
};

export default SensorySelect;
