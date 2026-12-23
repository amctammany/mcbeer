"use client";

import { ComponentProps, SyntheticEvent, useContext } from "react";
import { VariantProps, cva } from "class-variance-authority";
//import { SchemaFieldError } from "@/lib/validateSchema";
//import { inputStyles } from "./Input";
import clsx from "clsx";
import {
  SelectTrigger,
  SelectValue,
  Select,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Label } from "./Label";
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
} from "../ui/field";
import { Input, InputProps } from "./Input";
import { RevisionContext } from "@/contexts/RevisionContext";
import { InputGroup } from "../ui/input-group";
import { FormStateContext } from "@/contexts/FormStateContext";

export type SelectFieldProps<T extends FieldValues> = {
  register?: UseFormRegister<T>;
  revisable?: boolean;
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
  options?: Record<string | number, string | number>;
  onChange?: React.ChangeEventHandler<HTMLSelectElement>;
  orientation?: "responsive" | "horizontal" | "vertical";

  //onChange?: (e: SyntheticEvent) => void;
  //onBlur?: (e: SyntheticEvent) => void;
  value?: any;
  ref?: any;
};
export function SelectField<T extends FieldValues>({
  name,
  className,
  description,
  label,
  placeholder,
  options,
  orientation = "vertical",
  value,
  includeBlank = false,
  revisable = true,
}: SelectFieldProps<T>) {
  const { register, getFieldState, formState, control } = useFormContext<T>();

  const state = useContext(FormStateContext);
  const fieldState = getFieldState(name);
  const id = `${name}-select`;
  const revisionContext = useContext(RevisionContext);
  const onValueChange = (cb: (newValue: any) => void) => (newValue: any) => {
    if (revisable)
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
  const opts = includeBlank ? { "": "", ...options } : options;
  const items = Object.entries(opts ?? {}).map(
    ([label, value]: [string | number, number | string]) => ({
      label,
      value,
    }),
  );
  const error = fieldState.error ?? formState.errors?.[name];

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <FieldGroup>
          <Field
            className="bg-white rounded-md gap-2"
            orientation={orientation}
            data-invalid={!!error}
          >
            <FieldContent className="gap-2 w-full">
              <FieldLabel htmlFor={id}>{label ?? ""}</FieldLabel>
              <FieldDescription>{description ?? ""}</FieldDescription>
            </FieldContent>
            <InputGroup className="gap- w-full grow flex-1">
              <Select
                name={field.name}
                value={field.value ?? items[0]}
                onValueChange={onValueChange(field.onChange)}
                items={items}
              >
                <SelectTrigger
                  id={id}
                  aria-invalid={!!error}
                  aria-label={field.value}
                  className={clsx("min-w-30  grow", className)}
                >
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {items.map(({ label, value }) => (
                    <SelectItem key={label} value={value as any}>
                      <div className=" grow text-center">{label as any}</div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </InputGroup>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        </FieldGroup>
      )}
    />
  );
}
/**
 * "use client";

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
  const a = Array.from({ length: max }, (_, index) => index + offset);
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
  const onValueChange = (cb: (newValue: any) => void) => (newValue: any) => {
    console.log(cb, newValue);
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
          <Field
            orientation={orientation}
            data-invalid={fieldState.invalid}
            className="flex items-center gap-1 *:first:rounded-l-md *:last:rounded-r-md"
          >
            <FieldLabel className="my-auto flex-1">
              <Label className="lock text-left">{label}</Label>
            </FieldLabel>

            <div>
              <RadioGroup
                name={field.name}
                defaultValue={defaultValue ?? options?.[0].id}
                value={field.value ?? defaultValue ?? options?.[0].id}
                onValueChange={onValueChange(field.onChange)}
                aria-invalid={fieldState.invalid}
                className={clsx(
                  "grid-flow-col justify-items-stretch",
                  "gap-0 *:not-last:border-r-4 border-black rounded-lg border-2",
                  className,
                )}
              >
                {(options ?? []).map((opt) => (
                  <Field key={opt.id}>
                    <RadioGroupItem
                      value={opt.id}
                      id={`${id}-${opt.id}`}
                      className="peer/radiogroup "
                    />
                    <label
                      htmlFor={`${id}-${opt.id}`}
                      className="px-4 py-2 cursor-pointer text-center peer-checked/radio-group-item:bg-blue-500 group-checked/radio-group-item:bg-blue-500 group-checked/radio-group-item:text-white"
                    >
                      {opt.title}
                    </label>
                  </Field>
                ))}
              </RadioGroup>
            </div>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        </div>
      )}
    />
  );
}
 */
