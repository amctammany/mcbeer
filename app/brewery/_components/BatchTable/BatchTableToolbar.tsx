import IconButton from "@/components/Button/IconButton";
import { TopBar } from "@/components/TopBar/TopBar";
import { Plus } from "lucide-react";
import React from "react";

export default function BreweryBatchTableToolbar({ id }: { id: string }) {
  return (
    <TopBar breadcrumbs={[{ title: "Batches" }]}>
      <IconButton
        icon={Plus}
        variant="outline"
        href={`/brewery/${id}/batches/new`}
      >
        Add
      </IconButton>
    </TopBar>
  );
}
