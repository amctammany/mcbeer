"use client";
import { FormStateContext } from "@/contexts/FormStateContext";
import { MaskContext } from "@/contexts/MaskContext";
import { RevisionContext } from "@/contexts/RevisionContext";
import {
  UserPreferencesContext,
  UserPreferencesType,
} from "@/contexts/UserPreferencesContext";
import { UserPreferences } from "@/generated/prisma/client";
import useRevisionHistory from "@/hooks/useRevisionHistory";
import { adjustUnits } from "@/lib/Converter/adjustUnits";
import { UnitTypeDict } from "@/lib/Converter/UnitDict";
import { State } from "@/lib/validateSchema";
import { AdjustedRecipeType } from "@/types/Recipe";
import { ExtendedUser } from "@/types/User";
import React, {
  startTransition,
  useActionState,
  useContext,
  useEffect,
  useMemo,
} from "react";
import {
  FieldValues,
  FormProvider,
  FormSubmitHandler,
  SubmitHandler,
  useForm,
  type UseFormProps,
} from "react-hook-form";

export type FormProps<T extends FieldValues> = {
  action: any;
  src?: T;
  decorator?: (data: FormData) => FormData;
  // mask?: any;
  // preferences: UserPreferencesType;
  clientCb?: any;
  submitCb?: any; //SubmitHandler<FormData>;
  formProps?: UseFormProps;
  modals?: React.ReactNode | React.ReactNode[];
  toolbar?: React.ReactNode | React.ReactNode[];
  children?: React.ReactNode | React.ReactNode[];
};
export function Form<T extends FieldValues>({
  // preferences,
  action,
  clientCb,
  toolbar,
  modals,
  src = {} as T,
  submitCb,
  // mask = {},
  decorator,
  formProps,
  children,
}: FormProps<T>) {
  const { mask } = useContext(MaskContext);
  const preferenceContext = useContext(UserPreferencesContext);
  const adjusted = adjustUnits({
    src,
    mask,
    prefs: preferenceContext,
    inline: false,
    precision: 3,
    dir: true,
  });

  const [_state, formAction] = useActionState<State<T>, FormData>(action, {
    success: false,
    data: adjusted,
    // errors: [],
  });

  const [state, setState] = React.useState(_state);
  useEffect(() => {
    // console.log("state changed", _state);
    setState(_state);
  }, [_state]);
  useEffect(() => {
    console.log("src changed", src);
    if (src)
      setState((old) => ({
        ...old,
        data: adjustUnits({
          src,
          mask,
          prefs: preferenceContext,
          inline: false,
          dir: true,
        }),
      }));
  }, [src]);
  const serverErrors = useMemo(() => {
    if (state.success || !state.errors) return undefined;
    const errors: any = {};
    for (const [name, message] of Object.entries(state.errors)) {
      errors[name] = { type: "server", message };
    }
    return errors;
  }, [state]);
  console.log("serverErrors", serverErrors);
  const form = useForm({
    // reValidateMode: "onBlur",
    // mode: "onTouched",
    // resetOptions: {
    //   keepDefaultValues: true,
    //   keepDirtyValues: true,
    //   keepValues: true,
    // },
    values: state.data,
    defaultValues: state.data as any,
    errors: state.errors,
    // errors: serverErrors,

    ...formProps,
  });
  console.log(state.errors, serverErrors);
  useEffect(() => {
    console.log("state changed", _state);
    const d = Object.entries(_state.data).map(([name, value]) => [
      name,
      value !== "" && !Number.isNaN(Number(value)) ? Number(value) : value,
    ]);
    console.log("fixed", d);
    setState({ ..._state, data: Object.fromEntries(d) });
    // if (_state.errors) {
    //   Object.entries(_state.errors).forEach(([name, error]) => {
    //     console.log("setting error", name, error);
    //     form.setError(name, error);
    //   });
    // }
  }, [_state]);
  const newFormAction = (payload: FormData) =>
    decorator ? formAction(decorator(payload)) : formAction(payload);
  const revision = useRevisionHistory<ExtendedUser>(
    form.getValues() as any,
    form.setValue as any,
  );

  const onSubmit: SubmitHandler<FieldValues> = (d, e) => {
    // Wrap the async operation in startTransition
    // console.log(Promise.resolve(action(data)));
    const data = form.getValues();
    startTransition(() => {
      // Perform your non-urgent updates here, e.g., API call or server action
      console.log("Submitting data:", { d, _state, data, e });
      // const r newFormAction(data);
      // setState(r);
      // await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate an async call
      const cb = (d: any) => {
        const clientRes = clientCb?.(data);
        const submitRes = submitCb?.(data);
      };
      form.handleSubmit(cb)();
      console.log("Submission complete");
    });
  };
  const handleSubmit: any = (e: any) => {
    console.log(e);
    // const clientRes = clientCb?.(d);
    // const submitRes = submitCb?.(d);
    // console.log("handleSubmit", { d, clientRes, submitRes });
  };
  // const onSubmit = startTransition(() => form.handleSubmit(action));
  return (
    <FormProvider {...form}>
      {/* <UserPreferencesContext value={preferences}> */}
      <FormStateContext value={_state}>
        <RevisionContext value={revision}>
          <form action={newFormAction} onSubmit={onSubmit}>
            {toolbar}
            {children}
          </form>
          {modals}
        </RevisionContext>
      </FormStateContext>
      {/* </UserPreferencesContext> */}
    </FormProvider>
  );
}

export default Form;
