"use client";

import Form from "@/components/Form/Form";
import {
  makeRadioRange,
  RadioGroupField,
} from "@/components/Form/RadioGroupField";
import { TextAreaField } from "@/components/Form/TextAreaField";
import { TextField } from "@/components/Form/TextField";
import Prop from "@/components/Prop/Prop";
import Section from "@/components/Section";
import { AromaGroups } from "@/generated/prisma/enums";
import {
  AdjustedHopType,
  HopInputType,
  HopSensoryInputType,
  HopSensoryPanelType,
  HopType,
} from "@/types/Ingredient";
import clsx from "clsx";
import { FormProvider, useForm, useFormContext } from "react-hook-form";
import AromaSelect from "../AromaSelect";
import { use, useContext } from "react";
import { IngredientContext } from "@/contexts/IngredientContext";
import { CharacteristicAroma } from "@/generated/prisma/client";
import { lowerFirst } from "@/lib/utils";

export type HopSensoryFormContainerProps<S = unknown> = {
  src?: HopSensoryPanelType;
  // preferences: UserPreferencesType;
  action: (state: S, formData: FormData) => Promise<S> | S;
  children?: React.ReactNode | React.ReactNode[];
};
export function HopSensoryFormContainer({
  action,
  src,
  // preferences,
  children,
}: HopSensoryFormContainerProps) {
  const {
    citrus,
    floral,
    melon,
    earthy,
    fruity,
    menthol,
    sweetAromatic,
    vegetal,
    grassy,
    driedFruit,
    herbal,
    berry,
    stoneFruit,
    spicy,
    tropical,
    woody,
    pomme,
    onionGarlic,
    dank,
    hop,
    aromas,
    createdAt,
    purchaseDate,
    ...rest
  } = src ?? {};
  const adj = src
    ? Object.entries({
        // id,
        citrus,
        floral,
        melon,
        earthy,
        fruity,
        menthol,
        sweetAromatic,
        vegetal,
        grassy,
        driedFruit,
        herbal,
        berry,
        stoneFruit,
        spicy,
        tropical,
        woody,
        pomme,
        onionGarlic,
        dank,
      }).reduce<Record<string, number | string | undefined | string[]>>(
        (acc, [k, v]) => {
          acc[k] = (v ?? 0) * 10;
          return acc;
        },
        rest,
      )
    : undefined;
  if (adj) adj.aromaIds = (aromas ?? []).map(({ id }) => id);
  // console.log("hopSensFormCont", { src });
  // const [state, formAction] = useActionState<any, FormData>(action, null);
  // const form = useForm({
  //   defaultValues: profile,
  //   errors: state?.errors,
  // });
  // const revision = useRevisionHistory<HopType>(
  //   form.getValues() as any,
  //   form.setValue as any
  // );
  // const [state, formAction] = useActionState<any, FormData>(action, null);
  // console.log(action, src);
  return src ? (
    <Form action={action} src={adj}>
      {children}
    </Form>
  ) : (
    <FormProvider {...useForm()}>{children}</FormProvider>
  );
}
export type HopSensoryFormProps = {
  // preferences: UserPreferencesType;
  src?: HopSensoryPanelType;
  //   countries: string[];
  action?: any;
};
const aromaGroups: Partial<Record<Uncapitalize<AromaGroups>, string>> = {
  citrus: "Citrus",
  sweetAromatic: "Sweet Aromatic",
  floral: "Floral",
  melon: "Melon",
  earthy: "Earthy",
  fruity: "Fruity",
  menthol: "Menthol",
  vegetal: "Vegetal",
  grassy: "Grassy",
  driedFruit: "Dried Fruit",
  herbal: "Herbal",
  berry: "Berry",
  stoneFruit: "Stone Fruit",
  spicy: "Spicy",
  tropical: "Tropical",
  woody: "Woody",
  pomme: "Pomme",
  onionGarlic: "Onion/Garlic",
  dank: "Dark",
};
const tenScale = makeRadioRange(10);
export function HopSensoryForm({ src }: HopSensoryFormProps) {
  const { register, control } = useFormContext<HopSensoryInputType>();
  const i = useContext(IngredientContext);
  const aromas = use(i.aromasPromise) as CharacteristicAroma[];
  // const aromaRegister = register("aromaIds");
  const aromaRegister = register("aromaIds", {
    value: (src?.aromas ?? []).map(({ id }) => id),
  });
  return (
    // <div className={clsx({ hidden: src?.id === "undefined" })}>
    //   {/* <h2>{src?.hop?.name ?? "HopSensory"}</h2> */}
    //   <div
    //     // inert={!src}
    //     className={clsx(
    //       // "relative",
    //       "m-0 lg:m-2 lg:p-2 *:mb-1 *:m-2 gap-2 grid  lg:grid-cols-2",
    //       { "bg-gray-500": !src },
    //       { "*:opacity-15": !src },
    //     )}
    //   >
    <div>
      <Section title="Hop">
        <Prop label="Name" value={src?.hop?.name} />
        <Prop label="Description" value={src?.hop?.description} />
        <Prop label="Alpha" value={src?.hop?.alpha} />
      </Section>
      <Section title="General">
        <input type="hidden" {...register("id")} />
        <input type="hidden" {...register("userId")} />
        <input type="hidden" {...register("hopSlug")} />
        <input type="hidden" {...register("source")} value="user" />
        <TextField name="producer" label="Producer" />
        <TextField type="number" name="year" label="Year" />
        <TextAreaField name="notes" label="Notes" />
        <TextAreaField name="characteristics" label="Characteristics" />
      </Section>
      <Section title="Aromas" className="lg:col-span- ">
        <div className="*:p-0 gow *:border-b-2 w-fll">
          {Object.values(AromaGroups).map((name) => (
            <div key={name} className="lg:grid lg:grid-flow-col lg:grid-cols-2">
              <RadioGroupField
                defaultValue={0}
                name={lowerFirst(name)}
                // className="hidden"
                label={name}
                orientation="responsive"
                options={tenScale}
              />
              <AromaSelect
                // className="hidden"
                aromas={aromas}
                group={name}
                {...aromaRegister}
              />
            </div>
          ))}
        </div>
      </Section>
    </div>
    // </div>
    // </div>
  );
}
