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
import SensorySelect from "../SensorySelect";

export type HopSensoryProps = {
  src: HopSensoryPanelType;
  action: any;
};
export default function HopSensory({ action, src }: HopSensoryProps) {
  // const idMap = _src.reduce<Record<string, { label: string; value: number }>>(
  //   (acc, s, i) => {
  //     if (s.id)
  //       acc[s.id] = {
  //         label: s.id === "new" ? "Create New Panel" : s.id,
  //         value: i,
  //       };
  //     return acc;
  //   },
  //   {},
  // );
  const id = "hopSensoryPanelPath";
  // const [currentPanelId, setCurrentPanelId] = useState<string | undefined>(
  // undefined,
  // );
  // console.log({ idMap, _src, currentPanelId });
  // const items = [...Object.values(idMap)];
  // const source = useMemo(
  //   () =>
  //     currentPanelId !== undefined
  //       ? _src[idMap[currentPanelId].value]
  //       : undefined,
  //   [_src, currentPanelId],
  // );
  // const src =
  // _src.length > 0 ? _src[0] : ({ id: undefined } as HopSensoryPanelType);
  // console.log(src);
  // const onValueChange = (v: any, e: any) => {
  //   console.log({ v, e });
  //   if (v === "new") setCurrentPanelId(v);
  //   const id = _src[v]?.id;
  //   console.log({ v, e, id });
  //   if (id) setCurrentPanelId(id);
  // };
  // const action = src?.id && src.id !== "new" ? update : create;

  return (
    <div className="relative">
      <HopSensoryFormContainer src={src} action={action}>
        <HopSensoryToolbar slug={src?.hopSlug} />
        <HopSensoryForm src={src} />
      </HopSensoryFormContainer>
    </div>
  );
}
