import { LinearProgress, Stack, Typography } from "@mui/material";

import { formatCurrency } from "@utils/index";
import type { TopProduct } from "@pages/Painel/types/TopProduct";

interface TopProductRowProps {
  product: TopProduct;
  position: number;
  maxQuantity: number;
}

export default function TopProductRow({
  product,
  position,
  maxQuantity,
}: TopProductRowProps) {
  return (
    <Stack gap={0.75}>
      <Stack direction="row" alignItems="baseline" gap={1}>
        <Typography
          variant="body2"
          fontWeight={800}
          color="text.disabled"
          sx={{ minWidth: 20 }}
        >
          {position}
        </Typography>
        <Typography variant="body2" fontWeight={700} noWrap sx={{ flex: 1 }}>
          {product.name}
        </Typography>
        <Typography variant="body2" fontWeight={700}>
          {product.quantity}×
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ minWidth: 88, textAlign: "right" }}
        >
          {formatCurrency(product.revenue)}
        </Typography>
      </Stack>
      <LinearProgress
        variant="determinate"
        color="secondary"
        value={(product.quantity / maxQuantity) * 100}
        sx={{ height: 6, ml: "28px" }}
      />
    </Stack>
  );
}
