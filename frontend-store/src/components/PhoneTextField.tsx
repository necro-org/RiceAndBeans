import { PatternFormat, type PatternFormatProps } from "react-number-format";

interface PhoneTextFieldProps extends Omit<
  PatternFormatProps,
  "format" | "value" | "onChange" | "onValueChange"
> {
  value: string;
  onChange: (digits: string) => void;
}

export default function PhoneTextField({
  value,
  onChange,
  ...rest
}: PhoneTextFieldProps) {
  return (
    <PatternFormat
      {...rest}
      type="tel"
      inputMode="tel"
      autoComplete="tel"
      format="(##) #####-####"
      mask="_"
      placeholder="(00) 00000-0000"
      valueIsNumericString
      value={value}
      onValueChange={({ value: digits }) => onChange(digits)}
    />
  );
}
