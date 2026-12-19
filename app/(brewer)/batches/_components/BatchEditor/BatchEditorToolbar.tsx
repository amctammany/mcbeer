"use client";
import IconButton from "@/components/Button/IconButton";
import { TopBar } from "@/components/TopBar/TopBar";
import { Button } from "@/components/ui/button";
import { RevisionContext } from "@/contexts/RevisionContext";
import { BatchType, ExtendedBatchType } from "@/types/Brewery";
import { Redo, Save, Undo } from "lucide-react";
import React, { useContext } from "react";
export type BatchEditorToolbarProps = {
  src: ExtendedBatchType;
};
export default function BatchEditorToolbar({ src }: BatchEditorToolbarProps) {
  const { handleRedo, handleUndo, canRedo, canUndo } =
    useContext(RevisionContext)!;

  return (
    <TopBar
      breadcrumbs={[
        { title: "Brewery" },
        { title: "Batchs", url: "/batchs" },
        ...(src.id
          ? [
              {
                title: src.id,
                url: `/batchs/${src.id}`,
              },
            ]
          : [{ title: "New" }]),
      ]}
    >
      <IconButton
        type="button"
        icon={Undo}
        onClick={handleUndo}
        disabled={!canUndo}
      >
        Undo
      </IconButton>
      <IconButton
        type="button"
        icon={Redo}
        onClick={handleRedo}
        disabled={!canRedo}
      >
        Redo
      </IconButton>
      <IconButton icon={Save} type="submit">
        Save
      </IconButton>
    </TopBar>
  );
}
