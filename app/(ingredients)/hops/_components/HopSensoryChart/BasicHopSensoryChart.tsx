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
  value: {
    label: "Value",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;
export type HopSensoryChartProps = {
  src?: AdjustedHopType;
  data: HopSensoryChartData;
  // keys?: string[];
};
export function BasicHopSensoryChart({ data: _data }: HopSensoryChartProps) {
  const data = Object.entries(_data).map(
    ([aroma, { value, avg, crosby, owned, yakimachief, user, expert }]) => ({
      aroma,
      value: (value ?? 0) * 10,
    }),
  );

  const renderLegend: any = (props: { payload: any[] }) => {
    const { payload } = props;
    // console.log(payload);
    return (
      <ul className="">
        {payload.map((entry, index) => (
          <li
            key={`item-${index}`}
            className="mx-3 inline-flex border px-2 py-1"
          >
            <label htmlFor={`item-${index}`}>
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
          name="Value"
          dataKey="value"
          fill="var(--color-chart-1)"
          fillOpacity={0.6}
        />

        {/* <Legend content={renderLegend} /> */}
      </RadarChart>
    </ChartContainer>
  );
}
