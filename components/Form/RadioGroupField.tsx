"use client";

import { ComponentProps, SyntheticEvent, useContext } from "react";
import { VariantProps, cva } from "class-variance-authority";
//import { SchemaFieldError } from "@/lib/validateSchema";
//import { inputStyles } from "./Input";
import clsx from "clsx";
import {
  Control,
  Controller,
  FieldPath,
  FieldValues,
  useFormContext,
  UseFormRegister,
} from "react-hook-form";
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldContent,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "../ui/field";
import { Input, InputProps } from "./Input";
import { RevisionContext } from "@/contexts/RevisionContext";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";

export type RadioGroupItemProps = {
  id: string;
  title: string | React.ReactNode;
  description?: string | React.ReactNode;
};
export type RadioGroupFieldProps<T extends FieldValues> = {
  register?: UseFormRegister<T>;
  className?: string;
  control?: Control<T>;
  name: FieldPath<T>;
  description?: string | React.ReactNode;
  label?: string | React.ReactNode;
  suffix?: string | React.ReactNode;
  defaultValue?: any;
  disabled?: boolean;
  error?: string | React.ReactNode;
  placeholder?: string | React.ReactNode;
  includeBlank?: boolean;
  children?: React.ReactNode | React.ReactNode[];
  options?: RadioGroupItemProps[];
  onChange?: React.ChangeEventHandler<HTMLSelectElement>;
  orientation?: "responsive" | "horizontal" | "vertical";

  //onChange?: (e: SyntheticEvent) => void;
  //onBlur?: (e: SyntheticEvent) => void;
  value?: any;
  ref?: any;
};
export function makeRadioRange(max: number, offset = 0) {
  const a = Array.from({ length: max + 1 }, (_, index) => index + offset);
  return makeRadioOptions(
    a.reduce(
      (acc, n) => {
        acc[n] = n;
        return acc;
      },
      {} as Record<number, number>,
    ),
  );
}
export function makeRadioOptions(enumObj: any): RadioGroupItemProps[] {
  return Object.keys(enumObj).map((key) => ({
    id: enumObj[key],
    title: key,
    description: "",
  }));
}
export function RadioGroupField<T extends FieldValues>({
  name,
  className,
  description,
  defaultValue,
  label,
  placeholder,
  orientation = "horizontal",
  options,
  value,
}: RadioGroupFieldProps<T>) {
  const { register, getFieldState, control } = useFormContext<T>();
  const revisionContext = useContext(RevisionContext);
  const onValueChange =
    (cb: (newValue: any) => void) => (newValue: any, event: any) => {
      console.log(cb, event);
      event.event.target.blur();
      revisionContext?.update({
        type: "SET",
        payload: {
          name,
          prev: value,
          value: newValue,
        },
      });
      cb(newValue);
    };
  const id = `${name}-radiogroup`;
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <div className="grid *:first:gro">
          <FieldGroup>
            <Field
              orientation={orientation}
              data-invalid={fieldState.invalid}
              className="flex rid-flow-row items-center gap-1 *:first:rounded-l-md *:last:rounded-r-md flex-ol lg:flx-row"
            >
              <FieldLabel className="my-auto flex-1 grid text-center md:text-left text-sm md:text-base mx-auto">
                {label}
              </FieldLabel>
              <div className="w-fit lex-2">
                <RadioGroup
                  name={field.name}
                  defaultValue={defaultValue ?? options?.[0].id}
                  value={field.value ?? defaultValue ?? options?.[0].id}
                  onValueChange={onValueChange(field.onChange)}
                  aria-invalid={fieldState.invalid}
                  className={clsx(
                    "grid grid-flow-col grid-cols-11 justify-items-stretch",
                    "gap-0  border-black rounded-lg border-2",
                    className,
                  )}
                >
                  {(options ?? []).map((opt) => (
                    <div key={opt.id} className="group/radio-group-itm grid">
                      <RadioGroupItem
                        inert
                        value={opt.id}
                        id={`${id}-${opt.id}`}
                        className="hidden "
                      />

                      <label
                        htmlFor={`${id}-${opt.id}`}
                        className="block p-1 md:px-2 md:py-2 text-sm md:text-base cursor-pointer text-center peer-checked:bg-blue-500 group-has-checked/radio-group-itm:bg-blue-500 group-has-checked/radio-group-itm:text-white w-full rounded-md"
                      >
                        {opt.title}
                      </label>
                    </div>
                  ))}
                </RadioGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </div>
            </Field>
          </FieldGroup>
        </div>
      )}
    />
  );
}
