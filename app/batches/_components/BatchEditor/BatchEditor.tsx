import { ExtendedBatchType } from "@/types/Brewery";
import React from "react";
import BatchForm, { BatchFormContainer } from "./BatchForm";
import BatchEditorToolbar from "./BatchEditorToolbar";

export type BatchEditorProps = {
  src: ExtendedBatchType;
  action: any;
};
export default function BatchEditor({ src, action }: BatchEditorProps) {
  return (
    <BatchFormContainer src={src} action={action}>
      <BatchEditorToolbar src={src} />
      <BatchForm src={src} />
    </BatchFormContainer>
  );
}
