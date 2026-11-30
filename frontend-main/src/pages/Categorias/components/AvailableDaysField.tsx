import {
  FormHelperText,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { Controller } from "react-hook-form";

import type { DayOfWeek } from "../api/types/DayOfWeek";
import { weekDays } from "../utils/weekDays";

interface AvailableDaysFieldProps {
  name: string;
}

export default function AvailableDaysField({ name }: AvailableDaysFieldProps) {
  return (
    <Controller
      name={name}
      render={({ field }) => {
        const selected: DayOfWeek[] = field.value ?? [];

        return (
          <Stack gap={0.75}>
            <Typography variant="body2" fontWeight={600}>
              Dias disponíveis
            </Typography>
            <ToggleButtonGroup
              value={selected}
              onChange={(_, value: DayOfWeek[]) => field.onChange(value)}
              size="small"
              sx={{ flexWrap: "wrap" }}
            >
              {weekDays.map((day) => (
                <ToggleButton
                  key={day.value}
                  value={day.value}
                  sx={{
                    minWidth: 52,
                    fontWeight: 700,
                    "&.Mui-selected, &.Mui-selected:hover": {
                      backgroundColor: "primary.main",
                      borderColor: "primary.main",
                      color: "primary.contrastText",
                    },
                  }}
                >
                  {day.label}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
            <FormHelperText sx={{ m: 0 }}>
              {selected.length === 0
                ? "Nenhum dia marcado: a categoria aparece todos os dias."
                : "A categoria só aparece na loja nos dias marcados."}
            </FormHelperText>
          </Stack>
        );
      }}
    />
  );
}
