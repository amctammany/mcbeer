import { AmountProp } from "@/components/Prop/AmountProp";
import Prop from "@/components/Prop/Prop";
import Section from "@/components/Section";
import { AdjustedRecipeType, RecipeType } from "@/types/Recipe";
import React from "react";
import { HopIngredientItem } from "./HopIngredientItem";
import { FermentableIngredientItem } from "./FermentableIngredientItem";
import { YeastIngredientItem } from "./YeastIngredientItem";
import FermentationSection from "./FermentationSection";
import MashSection from "./MashSection";
import WaterSection from "./WaterSection";
import { reduceUnits } from "@/lib/Converter/adjustUnits";
import { calculateVitals } from "@/lib/calculators/recipeCalculator";
export type RecipeDisplayProps = {
  src: AdjustedRecipeType;
};

export default function RecipeDisplay({ src }: RecipeDisplayProps) {
  const totalFermentables = src.fermentableIngredients?.reduce(
    (acc, f) => acc + f.amount.value,
    0,
  );
  const vitals = calculateVitals(reduceUnits(src) as any);
  return (
    <div>
      <div className="lg:p-2 lg:gap-2 *:mb-1 grid  md:grid-cols-2 lg:grid-cols-3 lg:col-span-2 mx-auto">
        <Section title="General" className="col-span-2 lg:col-span-1">
          <Prop label="Name" value={src.name} />
          <Prop label="Owner" value={src.owner?.name} />
          <Prop label="Brewery" value={src.brewery?.name} />
          <Prop label="Description" value={src.description} />
        </Section>
        <Section title="Equipment">
          <Prop label="Equipment Profile" value={src.EquipmentProfile?.name} />
          <AmountProp label="Boil Time" name="boilTime" value={src.boilTime} />
          <AmountProp
            label="Efficiency"
            name="brewEfficiency"
            value={src.brewEfficiency}
          />
          <AmountProp
            label="Batch Volume"
            name="batchVolume"
            value={src.batchVolume}
          />
        </Section>
        <Section title="Style">
          <Prop
            label="Style"
            value={`${src.styleIdentifier} - ${src.style?.name}`}
          />
          <Prop label="IBUs" value={vitals.IBUs} />
          <Prop label="OG" value={vitals.OG} />
          <Prop label="FG" value={vitals.FG} />
          <Prop label="ABV" value={vitals.ABV} />
          <Prop label="SRM" value={vitals.SRM} />
        </Section>
        <Section title="Ingredients" className="col-span-2 lg:col-span-3">
          {(src.hopIngredients ?? [])
            .sort((a, b) => b.duration.value - a.duration.value)
            .map((hop, index) => (
              <HopIngredientItem src={hop} key={index} />
            ))}
          {(src.fermentableIngredients ?? [])
            .sort((a, b) => b.amount.value - a.amount.value)
            .map((ferm, index) => (
              <FermentableIngredientItem
                src={ferm}
                key={index}
                index={index}
                totalFermentables={totalFermentables}
              />
            ))}
          {(src.yeastIngredients ?? []).map((yeast, index) => (
            <YeastIngredientItem src={yeast} key={index} />
          ))}
        </Section>
        <div className="col-span-2 lg:col-span-3 grid md:grid-cols-2 gap-1 lg:gap-2">
          <WaterSection src={src} />
          <MashSection src={src} />
          <FermentationSection src={src} />
        </div>
      </div>
      <div className="hidden m-4">{JSON.stringify(reduceUnits(src))}</div>
    </div>
  );
}
