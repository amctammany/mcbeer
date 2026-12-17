import ListItem from "@/components/Form/List/ListItem";
import ListItemContent from "@/components/Form/List/ListItemContent";
import ListItemIcon from "@/components/Form/List/ListItemIcon";
import ListItemTitle from "@/components/Form/List/ListItemTitle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  BaseHopType,
  HopSensoryChartData,
  HopSensoryPanelType,
} from "@/types/Ingredient";
import { HopIcon, InfoIcon } from "lucide-react";
import Link from "next/link";
import React from "react";
import { HopSensoryChart } from "../HopSensoryPanel/HopSensoryChart";
import {
  addMultipleToChartData,
  aromaGroups,
} from "../HopSensoryPanel/HopSensoryPanel";
import { BasicHopSensoryChart } from "../HopSensoryChart/BasicHopSensoryChart";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import IconButton from "@/components/Button/IconButton";

export type HopSensoryPanelListItemProps = {
  src: HopSensoryPanelType;
  index: number;
};
export default function HopSensoryPanelListItem({
  src,
  index,
}: HopSensoryPanelListItemProps) {
  console.log(src);
  const root = aromaGroups.reduce((acc, g) => {
    acc[g] = { user: src[g] ?? 0 };
    return acc;
  }, {} as HopSensoryChartData);
  const chart = addMultipleToChartData(root, [src], "value");
  console.log(chart);
  return (
    <Card className="w-full grow border-2 p-2 ">
      <CardHeader>
        <CardTitle>{src.createdAt?.toDateString()}</CardTitle>
        <CardAction>
          <IconButton
            href={`/hops/${src.hopSlug}/sensory/${src.id}`}
            size="sm"
            icon={InfoIcon}
            label={"View"}
          />
        </CardAction>
      </CardHeader>
      <CardContent>
        <BasicHopSensoryChart data={chart} />
      </CardContent>
    </Card>
  );
  /**
  return (
    <Link href={`/hops/${src.hopSlug}/sensory/${src.id}`}>
      <ListItem>
        <ListItemIcon>
          <Avatar>
            <AvatarFallback className="border border-black">
              {index}
            </AvatarFallback>
          </Avatar>
        </ListItemIcon>
        <ListItemContent>
          <ListItemTitle>
            <h2>{src.createdAt?.toDateString()}</h2>
          </ListItemTitle>
          <HopSensoryChart data={chart} />
        </ListItemContent>
      </ListItem>
    </Link>
  ); */
}
