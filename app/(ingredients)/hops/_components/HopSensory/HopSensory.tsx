"use client";
import { HopSensoryPanelType, HopType } from "@/types/Ingredient";
import React, { useMemo, useState } from "react";
import { HopSensoryForm, HopSensoryFormContainer } from "./HopSensoryForm";
import HopSensoryToolbar from "./HopSensoryToolbar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { InputGroup } from "@/components/ui/input-group";
import { Field, FieldLabel } from "@/components/ui/field";
import clsx from "clsx";

type SensorySelectProps = {
  currentPanelId?: string;
  className?: string;
  orientation?: "horizontal" | "vertical" | "responsive";
  onValueChange?: any;
  // items: Record<string, { label: string; value: string | number }>[];
  items: { label: string | number; value: string | number }[];
};
const SensorySelect = ({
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
export type HopSensoryProps = {
  src: HopSensoryPanelType[];
  create: any;
  update: any;
};
export default function HopSensory({
  update,
  create,
  src: _src,
}: HopSensoryProps) {
  const idMap = _src.reduce<Record<string, { label: string; value: number }>>(
    (acc, s, i) => {
      if (s.id)
        acc[s.id] = {
          label: s.id === "new" ? "Create New Panel" : s.id,
          value: i,
        };
      return acc;
    },
    {},
  );
  const id = "hopSensoryPanelPath";
  const [currentPanelId, setCurrentPanelId] = useState<string | undefined>(
    undefined,
  );
  console.log({ idMap, _src, currentPanelId });
  const items = [...Object.values(idMap)];
  const source = useMemo(
    () =>
      currentPanelId !== undefined
        ? _src[idMap[currentPanelId].value]
        : undefined,
    [_src, currentPanelId],
  );
  // const src =
  // _src.length > 0 ? _src[0] : ({ id: undefined } as HopSensoryPanelType);
  // console.log(src);
  const onValueChange = (v: any, e: any) => {
    console.log({ v, e });
    if (v === "new") setCurrentPanelId(v);
    const id = _src[v]?.id;
    console.log({ v, e, id });
    if (id) setCurrentPanelId(id);
  };
  const action = source?.id && source.id !== "new" ? update : create;
  return (
    <div className="relative">
      <div
        className={clsx(
          "absolute z-50 top-1/8 left-1/4 -translate-x-1/4 -translate-y-1/4 w-3/4 h-1/4 bg-red-200 grid m-auto border-black border-2 rounded-lg opacity-100 ",
          { hidden: currentPanelId !== undefined },
        )}
      >
        <div className="w-full m-4">
          <h2 className="text-center font-bold text-2xl mx-auto my-4">
            Pick a Panel
          </h2>
          <div className="mx-auto w-1/2 h-1/2">
            <SensorySelect
              className="w-full p-4 bg-white"
              orientation="responsive"
              items={items}
              currentPanelId={currentPanelId}
              onValueChange={onValueChange}
            />
          </div>
        </div>
      </div>

      <HopSensoryFormContainer src={source} action={action}>
        <HopSensoryToolbar slug={source?.hopSlug}>
          <div className="z-200 relative bg-white">
            <SensorySelect
              items={items}
              currentPanelId={currentPanelId}
              onValueChange={onValueChange}
            />
          </div>
        </HopSensoryToolbar>
        <HopSensoryForm src={source} />
      </HopSensoryFormContainer>
    </div>
  );
}
