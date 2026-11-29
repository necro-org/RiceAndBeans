import { Skeleton, Stack, Typography } from "@mui/material";

import SectionCard from "@components/SectionCard";
import type { TopProduct } from "@pages/Painel/types/TopProduct";

import TopProductRow from "./components/TopProductRow";

interface TopProductsProps {
  products: TopProduct[];
  loading: boolean;
}

export default function TopProducts({ products, loading }: TopProductsProps) {
  const maxQuantity = Math.max(
    1,
    ...products.map((product) => product.quantity),
  );

  return (
    <SectionCard
      title="Mais vendidos hoje"
      subtitle="Por quantidade, sem pedidos cancelados"
      sx={{ height: "100%" }}
    >
      {loading ? (
        <Stack gap={2}>
          {[0, 1, 2].map((index) => (
            <Skeleton key={index} variant="text" height={32} />
          ))}
        </Stack>
      ) : products.length ? (
        <Stack gap={2}>
          {products.map((product, index) => (
            <TopProductRow
              key={product.name}
              product={product}
              position={index + 1}
              maxQuantity={maxQuantity}
            />
          ))}
        </Stack>
      ) : (
        <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
          Nenhuma venda hoje ainda. Os produtos aparecem aqui conforme os
          pedidos chegam.
        </Typography>
      )}
    </SectionCard>
  );
}
