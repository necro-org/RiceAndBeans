import { IconButton, Stack, Tooltip, Typography } from "@mui/material";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";

import { formatSelectionRule } from "@pages/Adicionais/utils/formatSelectionRule";

interface OptionGroupRowProps {
  optionGroup: {
    name: string;
    minSelections: number;
    maxSelections: number;
  };
  onRemove: () => void;
}

export default function OptionGroupRow({
  optionGroup,
  onRemove,
}: OptionGroupRowProps) {
  return (
    <Stack direction="row" alignItems="center" gap={1}>
      <Stack sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="body2" fontWeight={600} noWrap>
          {optionGroup.name}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {formatSelectionRule(optionGroup)}
        </Typography>
      </Stack>
      <Tooltip title="Remover do produto">
        <IconButton size="small" aria-label="Remover" onClick={onRemove}>
          <DeleteOutlineRoundedIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Stack>
  );
}
