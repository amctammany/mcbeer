import { ExtendedBatchType } from "@/types/Brewery";
import React from "react";
import BatchForm, { BatchFormContainer } from "./BatchForm";
import BatchEditorToolbar from "./BatchEditorToolbar";
import { RecipeFolderType } from "@/types/Recipe";

export type BatchEditorProps = {
  src: ExtendedBatchType;
  action: any;
  folders?: Promise<RecipeFolderType[]>
};
export default function BatchEditor({ src, action ,folders}: BatchEditorProps) {
  return (
    <BatchFormContainer src={src} action={action}>
      <BatchEditorToolbar src={src} />
      <BatchForm src={src} folders={folders} />
    </BatchFormContainer>
  );
}
