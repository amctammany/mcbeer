import IconButton from "@/components/Button/IconButton";
import { TopBar } from "@/components/TopBar/TopBar";
import { BatchType } from "@/types/Brewery";
import { Pencil, Split } from "lucide-react";
import React from "react";

export default function BatchDisplayToolbar({ src }: { src: BatchType }) {
  return (
    <TopBar
      breadcrumbs={[
        { title: "Batches", url: "/batches" },
        ...(src
          ? [
              {
                title: src.id!,
                url: `/batches/${src.id}`,
              },
            ]
          : []),
      ]}
    >
      <IconButton icon={Pencil} href={`/batches/${src.id}/edit`}>
        Edit
      </IconButton>
    </TopBar>
  );
}
