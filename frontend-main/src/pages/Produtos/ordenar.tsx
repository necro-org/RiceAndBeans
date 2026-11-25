import { Stack, Typography } from "@mui/material";

import SortPage from "@components/SortPage";
import { useGoTo } from "@hooks/useGoTo";
import { paths } from "@libs/paths";
import { formatCurrency } from "@utils/index";

import type { ProductResponse } from "./api/types/ProductResponse";
import { useChangeProductsPosition } from "./mutations/useChangeProductsPosition";
import { useProducts } from "./queries/useProducts";

export default function ProdutosOrdenar() {
  const pageTitle = "Ordenar produtos";

  const { data, isLoading } = useProducts();
  const { mutateAsync, isPending } = useChangeProductsPosition();
  const { goToProdutos } = useGoTo();

  async function handleSave(items: ProductResponse[]) {
    await mutateAsync(
      items.map((item, index) => ({ id: item.id, newPosition: index + 1 })),
    );
    goToProdutos();
  }

  return (
    <SortPage
      title={pageTitle}
      breadcrumbs={[
        { title: "Produtos", path: paths.produtos() },
        { title: pageTitle },
      ]}
      backPath={paths.produtos()}
      data={data}
      isLoading={isLoading}
      isSaving={isPending}
      onSave={handleSave}
      renderItem={(item) => (
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          gap={2}
        >
          <Stack sx={{ minWidth: 0 }}>
            <Typography variant="body2" fontWeight={600} noWrap>
              {item.name}
            </Typography>
            <Typography variant="caption" color="text.secondary" noWrap>
              {item.categoryName || "Sem categoria"}
            </Typography>
          </Stack>
          <Typography variant="body2" fontWeight={600} color="primary.dark">
            {formatCurrency(item.price)}
          </Typography>
        </Stack>
      )}
    />
  );
}
