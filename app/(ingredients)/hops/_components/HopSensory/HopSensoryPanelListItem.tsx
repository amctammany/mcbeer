import ListItem from "@/components/Form/List/ListItem";
import ListItemContent from "@/components/Form/List/ListItemContent";
import ListItemIcon from "@/components/Form/List/ListItemIcon";
import ListItemTitle from "@/components/Form/List/ListItemTitle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { BaseHopType, HopSensoryPanelType } from "@/types/Ingredient";
import { HopIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

export type HopSensoryPanelListItemProps = {
  src: HopSensoryPanelType;
  index: number;
};
export default function HopSensoryPanelListItem({
  src,
  index,
}: HopSensoryPanelListItemProps) {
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
        </ListItemContent>
      </ListItem>
    </Link>
  );
}
