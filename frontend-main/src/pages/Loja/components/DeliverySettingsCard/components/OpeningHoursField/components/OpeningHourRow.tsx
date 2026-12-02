import { FormControlLabel, Stack, Switch, Typography } from "@mui/material";
import { Controller, useFormContext, useWatch } from "react-hook-form";

import TextField from "@components/TextField";

interface OpeningHourRowProps {
  name: string;
  dayLabel: string;
}

export default function OpeningHourRow({ name, dayLabel }: OpeningHourRowProps) {
  const { control } = useFormContext();
  const isOpen: boolean = useWatch({ control, name: `${name}.isOpen` });

  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      alignItems={{ xs: "stretch", sm: "flex-start" }}
      gap={{ xs: 1, sm: 2 }}
    >
      <Controller
        name={`${name}.isOpen`}
        render={({ field }) => (
          <FormControlLabel
            sx={{ minWidth: 160, mt: { sm: 1 } }}
            control={
              <Switch
                checked={!!field.value}
                onChange={(_, checked) => field.onChange(checked)}
              />
            }
            label={
              <Stack>
                <Typography variant="body2" fontWeight={700}>
                  {dayLabel}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {isOpen ? "Aberto" : "Fechado"}
                </Typography>
              </Stack>
            }
          />
        )}
      />
      <Stack direction="row" gap={2} sx={{ flex: 1 }}>
        <TextField
          label="Abre às"
          name={`${name}.opensAt`}
          type="time"
          size="small"
          disabled={!isOpen}
          slotProps={{ inputLabel: { shrink: true } }}
          fullWidth
        />
        <TextField
          label="Fecha às"
          name={`${name}.closesAt`}
          type="time"
          size="small"
          disabled={!isOpen}
          slotProps={{ inputLabel: { shrink: true } }}
          fullWidth
        />
      </Stack>
    </Stack>
  );
}
