import { Button, IconButton, Stack, TextField, Tooltip } from "@mui/material";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";

import {
  addDays,
  fromDateInputValue,
  startOfDay,
  toDateInputValue,
} from "@utils/index";

interface DayPickerProps {
  value: Date;
  onChange: (day: Date) => void;
}

export default function DayPicker({ value, onChange }: DayPickerProps) {
  const today = startOfDay(new Date());
  const isToday = value.getTime() === today.getTime();

  return (
    <Stack direction="row" alignItems="center" gap={0.5}>
      <Tooltip title="Dia anterior">
        <IconButton
          aria-label="Dia anterior"
          onClick={() => onChange(addDays(value, -1))}
        >
          <ChevronLeftRoundedIcon />
        </IconButton>
      </Tooltip>
      <TextField
        type="date"
        aria-label="Dia"
        value={toDateInputValue(value)}
        onChange={(event) => {
          if (event.target.value)
            onChange(fromDateInputValue(event.target.value));
        }}
        slotProps={{ htmlInput: { max: toDateInputValue(today) } }}
        sx={{ width: 160 }}
      />
      <Tooltip title={isToday ? "" : "Próximo dia"}>
        <span>
          <IconButton
            aria-label="Próximo dia"
            onClick={() => onChange(addDays(value, 1))}
            disabled={isToday}
          >
            <ChevronRightRoundedIcon />
          </IconButton>
        </span>
      </Tooltip>
      {!isToday ? (
        <Button variant="outlined" onClick={() => onChange(today)}>
          Hoje
        </Button>
      ) : null}
    </Stack>
  );
}
