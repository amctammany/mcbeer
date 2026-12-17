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
import { TopBar } from "@/components/TopBar/TopBar";
import HopSensoryPanelListItem from "./HopSensoryPanelListItem";
import IconButton from "@/components/Button/IconButton";
import { PlusIcon } from "lucide-react";

export type HopSensoryHomeProps = {
  slug?: string;
  panels?: HopSensoryPanelType[];
  children?: React.ReactNode | React.ReactNode[];
};
export default function HopSensoryHome({
  slug,
  panels,
  children,
}: HopSensoryHomeProps) {
  return (
    <div>
      <TopBar
        breadcrumbs={[
          { title: "Ingredients" },
          { title: "Hops", url: "/hops" },
          { title: slug ?? "?", url: `/hops/${slug}` },
          { title: "Sensory" },
        ]}
      >
        {children}
        <IconButton
          icon={PlusIcon}
          label="Add Panel"
          href={`/hops/${slug}/sensory/new`}
        />
      </TopBar>

      <div>
        <h1>HopSensoryHome</h1>

        <div className="grid grid-cols-2 lg:grid-cols-3 p-2 gap-2 border-t-4 *:*:border-black *:*:border-b-2">
          {panels?.map((panel, index) => (
            <HopSensoryPanelListItem key={panel.id} src={panel} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
