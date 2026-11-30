import { IconButton, Stack, Tooltip, Typography } from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";

import type { ProductIngredientResponse } from "@pages/Produtos/api/types/ProductIngredientResponse";

interface IngredientRowProps {
  ingredient: ProductIngredientResponse;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
}

const minQuantity = 1;
const maxQuantity = 99;

export default function IngredientRow({
  ingredient,
  onQuantityChange,
  onRemove,
}: IngredientRowProps) {
  return (
    <Stack direction="row" alignItems="center" gap={1}>
      <Typography variant="body2" fontWeight={600} noWrap sx={{ flex: 1 }}>
        {ingredient.name}
      </Typography>
      <Stack direction="row" alignItems="center" gap={0.5}>
        <IconButton
          size="small"
          aria-label="Diminuir quantidade"
          disabled={ingredient.quantity <= minQuantity}
          onClick={() => onQuantityChange(ingredient.quantity - 1)}
        >
          <RemoveRoundedIcon fontSize="small" />
        </IconButton>
        <Typography
          variant="body2"
          fontWeight={700}
          sx={{ minWidth: 24, textAlign: "center" }}
        >
          {ingredient.quantity}
        </Typography>
        <IconButton
          size="small"
          aria-label="Aumentar quantidade"
          disabled={ingredient.quantity >= maxQuantity}
          onClick={() => onQuantityChange(ingredient.quantity + 1)}
        >
          <AddRoundedIcon fontSize="small" />
        </IconButton>
      </Stack>
      <Tooltip title="Remover da composição">
        <IconButton size="small" aria-label="Remover" onClick={onRemove}>
          <DeleteOutlineRoundedIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Stack>
  );
}
