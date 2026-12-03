import { Divider, FormHelperText, Stack, Typography } from "@mui/material";
import { useFormContext } from "react-hook-form";

import { weekDays } from "@pages/Categorias/utils/weekDays";

import OpeningHourRow from "./components/OpeningHourRow";

const fullDayNames = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
];

interface OpeningHoursFieldProps {
  name: string;
}

export default function OpeningHoursField({ name }: OpeningHoursFieldProps) {
  const { getFieldState, formState } = useFormContext();
  const { error } = getFieldState(name, formState);

  return (
    <Stack gap={1.5}>
      <Stack gap={0.25}>
        <Typography variant="body2" fontWeight={600}>
          Horário de funcionamento
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Fora desses horários a loja aparece como fechada e não recebe pedidos
          de fora. Quem pede pelo QR Code da mesa não é afetado. Horário de
          Brasília. Se fechar depois da meia-noite (ex.: 18:00 às 02:00), o
          fechamento vale para o dia seguinte.
        </Typography>
      </Stack>
      <Stack gap={1.5} divider={<Divider flexItem />}>
        {weekDays.map((day, index) => (
          <OpeningHourRow
            key={day.value}
            name={`${name}.${index}`}
            dayLabel={fullDayNames[index]}
          />
        ))}
      </Stack>
      {error?.message ? (
        <FormHelperText error sx={{ m: 0 }}>
          {error.message}
        </FormHelperText>
      ) : null}
    </Stack>
  );
}
