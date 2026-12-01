import { Grid, IconButton, Tooltip } from "@mui/material";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";

import CurrencyTextField from "@components/CurrencyTextField";
import TextField from "@components/TextField";

interface OptionRowProps {
  index: number;
  canRemove: boolean;
  onRemove: () => void;
}

export default function OptionRow({
  index,
  canRemove,
  onRemove,
}: OptionRowProps) {
  return (
    <Grid container spacing={1.5} alignItems="center" sx={{ py: 0.5 }}>
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField
          required
          size="small"
          label="Nome"
          name={`options.${index}.name`}
          fullWidth
          slotProps={{ htmlInput: { maxLength: 100 } }}
        />
      </Grid>
      <Grid size={{ xs: 5, sm: 3 }}>
        <CurrencyTextField
          size="small"
          label="Preço"
          name={`options.${index}.price`}
          prefix="R$ "
          fullWidth
        />
      </Grid>
      <Grid size={{ xs: 5, sm: 2 }}>
        <TextField
          size="small"
          label="Máx."
          type="number"
          name={`options.${index}.maxQuantity`}
          fullWidth
          slotProps={{ htmlInput: { min: 1, max: 99 } }}
        />
      </Grid>
      <Grid size={{ xs: 2, sm: 1 }} sx={{ textAlign: "right" }}>
        <Tooltip title="Remover opção">
          <span>
            <IconButton
              size="small"
              aria-label="Remover opção"
              disabled={!canRemove}
              onClick={onRemove}
            >
              <DeleteOutlineRoundedIcon fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>
      </Grid>
    </Grid>
  );
}
