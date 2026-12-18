import { TopBar } from "@/components/TopBar/TopBar";
import React from "react";

export default function Loading() {
  return (
    <div>
      <TopBar breadcrumbs={[{ title: "Recipes" }]}></TopBar>
    </div>
  );
}
