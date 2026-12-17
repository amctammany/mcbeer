import Section from "@/components/Section";
import { User } from "@/generated/prisma/client";
import { AromaGroups } from "@/generated/prisma/enums";
import {
  AdjustedHopType,
  HopSensoryChartData,
  HopType,
  HopSensoryPanelType,
  HopSensoryData,
} from "@/types/Ingredient";
import React from "react";
import { HopSensoryChart } from "./HopSensoryChart";
import { BaseUser } from "@/types/User";
import IconButton from "@/components/Button/IconButton";
import { GoalIcon } from "lucide-react";
const SensoryToolbar = ({ src }: { src: AdjustedHopType }) => {
  const href = `/hops/${src.slug}/sensory`;
  return (
    <div>
      <IconButton icon={GoalIcon} label={"adj"} href={href} />
    </div>
  );
};

export type HopSensoryPanelProps = {
  src: AdjustedHopType;
  userId?: string;
  className?: string;
  user?: BaseUser;
};
export const aromaGroups: Uncapitalize<
  Exclude<AromaGroups, "Other" | "OffFlavors">
>[] = [
  "sweetAromatic",
  "pomme",
  "citrus",
  "melon",
  "earthy",
  "tropical",
  "berry",
  "stoneFruit",
  "dank",
  "herbal",
  "floral",
  "grassy",
  "vegetal",
  "woody",
  "spicy",
  "onionGarlic",
  //   "offFlavors",
];
export function addToChartData(
  root: HopSensoryChartData,
  src: HopSensoryPanelType,
  key: keyof HopSensoryData,
) {
  const d = aromaGroups.reduce((acc, g) => {
    acc[g][key] = src[g] ?? 0;
    return acc;
  }, root);
  return d;
}
export function addMultipleToChartData(
  root: HopSensoryChartData,
  src: HopSensoryPanelType[],
  key: keyof HopSensoryData, //string,
) {
  const d = aromaGroups.reduce((acc, g) => {
    acc[g][key] =
      src.reduce((sAcc, s) => {
        // console.log({ acc, g, key, src, sAcc, s });
        return ((sAcc ?? 0) + (s[g]! ?? 0)) * 1;
      }, 0) / src.length;
    return acc;
  }, root);
  // console.log({ data: d });
  return d;
}

//function addToChartData(
//root: HopSensoryChartData,
//src: HopSensoryPanel,
//key: string
//) {
//return aromaGroups.reduce((acc, g) => {
//acc[g][key] = src[g] ?? 0;
//return acc;
//}, root);
//}

//type ChartData = Record<Uncapitalize<AromaGroups>, D>;
function makeAvgChartData(src: AdjustedHopType) {
  const res = (src?.hopSensoryPanels ?? []).reduce((acc, panel) => {
    return aromaGroups.reduce((acc2, group) => {
      acc2[group] = (acc2[group] ?? 0) + (panel[group]! ?? 0) * 1;
      return acc2;
    }, acc);
  }, {} as HopSensoryChartData<number>);
  return aromaGroups.reduce((acc, g) => {
    acc[g] = { avg: res[g] / (src?.hopSensoryPanels?.length ?? 1) };
    return acc;
  }, {} as HopSensoryChartData);
}
export function HopSensoryPanel({
  src,
  userId,
  className,
}: HopSensoryPanelProps) {
  const data = makeAvgChartData(src!);
  const yakimaPanels = (src.hopSensoryPanels ?? []).filter(
    (panel) => panel.source === "yakimachief",
  );
  const crosbyPanels = (src.hopSensoryPanels ?? []).filter(
    (panel) => panel.source === "crosby",
  );

  const userPanels = (src.hopSensoryPanels ?? []).filter(
    (panel) => panel.source === "user",
  );
  const ownedPanels = (src.hopSensoryPanels ?? []).filter(
    (panel) => panel.source === "user" && panel.userId === userId,
  );

  if (userPanels.length > 0) addMultipleToChartData(data, userPanels, "user");
  if (ownedPanels.length > 0)
    addMultipleToChartData(data, ownedPanels, "owned");
  if (yakimaPanels.length > 0)
    addMultipleToChartData(data, yakimaPanels, "yakimachief");
  if (crosbyPanels.length > 0)
    addMultipleToChartData(data, crosbyPanels, "crosby");

  return (
    <Section
      title="Sensory"
      actions={<SensoryToolbar src={src} />}
      className={className}
    >
      <HopSensoryChart data={data} src={src} />
    </Section>
  );
}
export default HopSensoryPanel;
