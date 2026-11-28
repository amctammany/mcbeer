"use client";
import { IngredientContext } from "@/contexts/IngredientContext";
import { RevisionContext } from "@/contexts/RevisionContext";
import { AromaGroups } from "@/generated/prisma/enums";
import { HopSensoryPanelType } from "@/types/Ingredient";
import clsx from "clsx";
import React, { use, useContext } from "react";
import { FieldValues, Path, useFormContext } from "react-hook-form";
export type AromaFormProps<T extends FieldValues> = {
  label?: string;
  name: Path<T>;
  className?: string;
  disabled?: boolean;
  group: AromaGroups;
};
export default function AromaForm<T extends FieldValues>({
  group,
  label,
  name,
  className,
  disabled = false,
}: AromaFormProps<T>) {
  const { aromasPromise } = useContext(IngredientContext);
  const revisionContext = useContext(RevisionContext);
  const f = useFormContext<HopSensoryPanelType>();
  const aromas = use(aromasPromise).filter((a) => a.group === group);

  return (
    <div
      className={clsx(
        " lg:grid flex flex-col lg:grid-cols-7 odd:bg-blue-50 ",
        className,
      )}
    >
      <div className="text-center lg:text-right px-1 text-lg lg:text-2xl underline">
        <span className=" shrink">{label ?? name}</span>
      </div>
      <div className={clsx("w-full", className)}>
        <div className="flex overflow-x-scroll scrollbar-h-0 scrollbar gap-x-2">
          {aromas.map((aroma) => (
            <div
              key={aroma.id}
              className="w-fit h-6 flex border b-1 rounded-lg  "
            >
              <label
                className="inline-flex border b-1 m-auto px-1 gap-0 has-checked:bg-red-100"
                htmlFor={`aroma-${aroma.id}`}
              >
                <input
                  className="peer m-auto size-3"
                  // {...props}
                  type="checkbox"
                  key={`aroma-${aroma.id}`}
                  id={`aroma-${aroma.id}`}
                  //name={props.name}
                  //onChange={handleChange}
                  value={aroma.id.toString()}
                  //checked={props.ref.current.toString() === i.toString()}
                />
                <span className="px-2 whitespace-nowrap block text-sm peer-checked:text-blue peer-checked:underline">
                  {aroma.name}
                </span>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
