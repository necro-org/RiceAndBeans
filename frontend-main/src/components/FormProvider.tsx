import {
  FormProvider as FormProviderHookForm,
  type FieldValues,
  type FormProviderProps as FormProviderPropsHookForm,
} from "react-hook-form";

export default function FormProvider<
  TFieldValues extends FieldValues,
  TContext = unknown,
  TTransformedValues = TFieldValues,
>({
  children,
  ...rest
}: FormProviderPropsHookForm<TFieldValues, TContext, TTransformedValues>) {
  return (
    <FormProviderHookForm {...rest}>
      <form noValidate onSubmit={(event) => event.preventDefault()}>
        {children}
      </form>
    </FormProviderHookForm>
  );
}
