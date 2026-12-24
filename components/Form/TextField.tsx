import { Label } from "./Label";
//import { cva } from "class-variance-authority";
import { cva, VariantProps } from "class-variance-authority";
import clsx from "clsx";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import { Input, InputProps } from "./Input";
import {
  Controller,
  FieldValue,
  FieldValues,
  useFormContext,
} from "react-hook-form";
import { RevisionContext } from "@/contexts/RevisionContext";
import { useContext } from "react";
import { get } from "@/lib/utils";
import { FormStateContext } from "@/contexts/FormStateContext";

export type TextFieldProps<T extends FieldValues> = InputProps<T> &
  VariantProps<typeof textFieldStyles>;
const textFieldStyles = cva(
  "disabled:bg-slate-50 disabled:shadow-none disabled:text-slate-500 disabled:border-slate-200 bg-white",
  {
    variants: {
      variant: {
        error: ["border-2 border-red-500 "],
        default: ["block border-2 "],
      },
      size: {
        default: ["w-full"],
        small: [""],
      },
      suffix: {
        default: [],
        active: ["border-r-0"],
      },
    },
    defaultVariants: { size: "default", variant: "default", suffix: "default" },
  },
);
export function TextField<T extends FieldValues>({
  name,
  // error,
  className,
  label,
  description,
  suffix,
  revisable = true,
  variant,
  value,
  type = "text",
  orientation = "responsive",
  //size,
  inputSize = "full",
  ...props
}: TextFieldProps<T>) {
  const id = `${name}-field`;
  const { getValues, register, getErrors, getFieldState, formState } =
    useFormContext();
  const revisionContext = useContext(RevisionContext);
  // const errors = getErrors();
  // console.log({ errors });
  const state = useContext(FormStateContext);
  const regProps = register(name);
  const fieldState = getFieldState(name);
  const onValueChange: (o: any) => React.ChangeEventHandler<HTMLInputElement> =
    (old) => (e) => {
      if (!revisable) return;
      const newValue = e.target.value;
      if (old !== newValue)
        revisionContext?.update({
          type: "SET",
          payload: {
            name,
            prev: get(state.data, name),
            value: newValue,
          },
        });
      // cb(e);
      // const converted = convert(newValue, false);
      // console.log({ name, value, newValue, converted });
    };

  // const error = state.errors?.[`${name}.value`] ?? state.errors?.[name]; //get(state.errors ?? {}, `${name}.value`);
  const error = formState.errors?.[name];

  // console.log({ name, error, fieldState, formState });
  return (
    <FieldGroup>
      <Field
        className="bg-white rounded-md"
        orientation={orientation}
        data-invalid={!!error}
      >
        <FieldContent className={label ? "grid w-full gap-2 " : "hidden"}>
          <FieldLabel htmlFor={id}>{label}</FieldLabel>

          <FieldDescription>{description}</FieldDescription>
        </FieldContent>
        <Input
          className="grow"
          id={id}
          type={type}
          {...props}
          {...regProps}
          onBlur={onValueChange(getValues(name))}
          aria-invalid={!!error}
          // defaultValue={formState.defaultValues?.[name]}

          // defaultValue={get(state.data ?? {}, name)}
          // onChange={(e) => onValueChange(regProps.onChange)(e.target.value)}
        />
        <FieldError errors={[formState.errors?.[name]]} />
      </Field>
    </FieldGroup>
  );
  /**
    </Field><Field>
      <FieldContent>
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
        <FieldDescription>{description}</FieldDescription>
        <FieldError>{error}</FieldError>
      </FieldContent>
      <Input id={id} name={name} {...props} />
    </Field>
  );
*/
}
