"use client";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  AdjustedHopType,
  HopSensoryChartData,
  HopType,
} from "@/types/Ingredient";
import React, { useState } from "react";
import { Radar, RadarChart, PolarAngleAxis, PolarGrid, Legend } from "recharts";
const chartConfig = {
  user: {
    label: "User",
    color: "var(--chart-3)",
  },
  owned: {
    label: "Owned",
    color: "var(--chart-1)",
  },

  crosby: {
    label: "Crosby",
    color: "var(--chart-2)",
  },

  yakimachief: {
    label: "Yakima Chief",
    color: "var(--chart-1)",
  },
  avg: {
    label: "Average",
    color: "var(--chart-4)",
  },
  value: {
    label: "Value",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;
export type HopSensoryChartProps = {
  src?: AdjustedHopType;
  data: HopSensoryChartData;
  keys?: string[];
};
export function HopSensoryChart({ data: _data, keys }: HopSensoryChartProps) {
  const data = Object.entries(_data).map(
    ([aroma, { value, avg, crosby, owned, yakimachief, user, expert }]) => ({
      aroma,
      owned: (owned ?? 0) * 10,
      value: (value ?? 0) * 10,
      crosby: (crosby ?? 0) * 10,
      yakimachief: (yakimachief ?? 0) * 10,
      avg: (avg ?? 0) * 10,
      user: (user ?? 0) * 10,
      expert,
    }),
  );
  // if (keys && keys.length > 0) {
  //   const filteredData = Object.entries(_data).map(([aroma, d]) => {
  //     return (keys as (keyof typeof d)[]).reduce((acc, k) => {
  //       if (k in d) acc[k] = d[k];
  //       return acc;
  //     }, d);
  //   });
  // }
  const useUser = data.every(({ user }) => user !== undefined);
  const useOwned = data.every(({ owned }) => owned !== undefined);
  const useAvg = data.every(({ avg }) => avg !== undefined);
  const useCrosby = data.every(({ crosby }) => crosby !== undefined);
  const useYakimaChief = data.every(
    ({ yakimachief }) => yakimachief !== undefined,
  );

  const useExpert = data.every(
    ({ yakimachief, crosby }) =>
      yakimachief !== undefined || crosby !== undefined,
  );

  const [showOwned, setShowOwned] = useState<boolean>(useOwned);
  const [showUser, setShowUser] = useState<boolean>(useUser);
  const [showAvg, setShowAvg] = useState<boolean>(useAvg);

  const [showCrosby, setShowCrosby] = useState<boolean>(useCrosby);
  const [showYakimaChief, setShowYakimaChief] =
    useState<boolean>(useYakimaChief);
  const [showExpert, setShowExpert] = useState<boolean>(useExpert);
  const handleClick: any = (index: number) => () => {
    console.log(index);
    if (index === 1) setShowAvg((old) => !old);
    if (index === 3) setShowUser((old) => !old);
    if (index === 2) setShowOwned((old) => !old);
    if (index === 4) setShowYakimaChief((old) => !old);
    if (index === 0) setShowCrosby((old) => !old);
  };
  const renderLegend: any = (props: { payload: any[] }) => {
    const { payload } = props;
    // console.log(payload);
    const getChecked = (index: number) => {
      if (index === 0) return showCrosby;
      if (index === 1) return showAvg;
      if (index === 2) return showOwned;
      if (index === 3) return showUser;
      if (index === 4) return showYakimaChief;
      return false;
    };

    return (
      <ul className="">
        {payload.map((entry, index) => (
          <li
            key={`item-${index}`}
            className="mx-3 inline-flex border px-2 py-1"
          >
            <label htmlFor={`item-${index}`}>
              <input
                id={`item-${index}`}
                type="checkbox"
                name={"selectedData"}
                onChange={handleClick(index)}
                checked={getChecked(index)}
              />
              <span className={`grow px-2 `} style={{ color: entry.color }}>
                {entry.value}
              </span>
              <svg
                className="inline align-middle mr-1 recharts-surface"
                width="14"
                height="14"
                viewBox="0 0 32 32"
                //style="display: inline-block; vertical-align: middle; margin-right: 4px;"
              >
                <title></title>
                <desc></desc>
                <path
                  stroke="none"
                  fill={entry.color}
                  d="M0,4h32v24h-32z"
                  className="recharts-legend-icon"
                ></path>
              </svg>
            </label>
          </li>
        ))}
      </ul>
    );
  };
  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square max-h-[550px]"
    >
      <RadarChart data={data} responsive>
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <PolarAngleAxis
          dataKey="aroma"
          tickLine={true}
          tickCount={10}
          // domain={[0, "dataMax"]}
        />
        <PolarGrid />
        <Radar
          className={showAvg ? "" : "hidden"}
          name="Global Avg"
          dataKey="avg"
          fill="var(--color-avg)"
          fillOpacity={0.6}
        />
        <Radar
          className={showUser ? "" : "hidden"}
          name="User"
          dataKey="user"
          fill="var(--color-user)"
          fillOpacity={0.7}
        />

        <Radar
          className={showOwned ? "" : "hidden"}
          name="Owned"
          dataKey="owned"
          fill="var(--color-owned)"
          fillOpacity={0.7}
        />
        <Radar
          className={showYakimaChief ? "" : "hidden"}
          name="Yakima Chief"
          dataKey="yakimachief"
          fill="var(--color-yakimachief)"
          fillOpacity={0.7}
        />
        <Radar
          className={showCrosby ? "" : "hidden"}
          name="Crosby"
          dataKey="crosby"
          fill="var(--color-crosby)"
          fillOpacity={0.7}
        />

        <Legend onClick={handleClick} content={renderLegend} />
      </RadarChart>
    </ChartContainer>
  );
}
