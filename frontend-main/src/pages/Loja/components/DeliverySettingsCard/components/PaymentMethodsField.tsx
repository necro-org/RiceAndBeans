import {
  Checkbox,
  FormControlLabel,
  FormHelperText,
  Stack,
  Typography,
} from "@mui/material";
import { Controller } from "react-hook-form";

import type { PaymentMethod } from "../../../api/types/PaymentMethod";
import { paymentMethods } from "../../../utils/paymentMethods";

interface PaymentMethodsFieldProps {
  name: string;
}

export default function PaymentMethodsField({ name }: PaymentMethodsFieldProps) {
  return (
    <Controller
      name={name}
      render={({ field, fieldState }) => {
        const selected: PaymentMethod[] = field.value ?? [];

        function toggle(value: PaymentMethod, checked: boolean) {
          field.onChange(
            checked
              ? [...selected, value]
              : selected.filter((item) => item !== value),
          );
        }

        return (
          <Stack gap={0.75}>
            <Typography variant="body2" fontWeight={600}>
              Formas de pagamento aceitas
            </Typography>
            <Stack direction="row" flexWrap="wrap" columnGap={2}>
              {paymentMethods.map((method) => (
                <FormControlLabel
                  key={method.value}
                  label={method.label}
                  control={
                    <Checkbox
                      checked={selected.includes(method.value)}
                      onChange={(_, checked) => toggle(method.value, checked)}
                    />
                  }
                />
              ))}
            </Stack>
            {fieldState.error ? (
              <FormHelperText error sx={{ m: 0 }}>
                {fieldState.error.message}
              </FormHelperText>
            ) : null}
          </Stack>
        );
      }}
    />
  );
}
