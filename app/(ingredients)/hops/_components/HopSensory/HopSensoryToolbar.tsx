import IconButton from "@/components/Button/IconButton";
import { TopBar } from "@/components/TopBar/TopBar";
import type { HopSensoryPanelType, HopType } from "@/types/Ingredient";
import { Pencil, Save, Split } from "lucide-react";
import React from "react";

export default function HopSensoryToolbar({
  slug,
  children,
}: {
  slug?: string;
  children?: React.ReactNode | React.ReactNode[];
}) {
  return (
    <TopBar
      breadcrumbs={[
        { title: "Ingredients" },
        { title: "Hops", url: "/hops" },
        { title: slug ?? "?", url: `/hops/${slug}` },
        { title: "Sensory" },
      ]}
    >
      {children}
      <IconButton icon={Save} type="submit">
        Save
      </IconButton>
    </TopBar>
  );
}
