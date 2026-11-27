import { HopSensoryPanelType, HopType } from "@/types/Ingredient";
import React from "react";
import { HopSensoryForm, HopSensoryFormContainer } from "./HopSensoryForm";
import HopSensoryToolbar from "./HopSensoryToolbar";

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
  const src =
    _src.length > 0 ? _src[0] : ({ id: undefined } as HopSensoryPanelType);
  console.log(src);
  const action = src.id ? update : create;
  return (
    <HopSensoryFormContainer src={src} action={action}>
      <HopSensoryToolbar slug={src.hopSlug} />
      <HopSensoryForm src={src} />
    </HopSensoryFormContainer>
  );
}
