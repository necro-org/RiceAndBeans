import { Typography } from "@mui/material";

import SortPage from "@components/SortPage";
import { useGoTo } from "@hooks/useGoTo";
import { paths } from "@libs/paths";

import type { CategoryResponse } from "./api/types/CategoryResponse";
import { useChangeCategoriesPosition } from "./mutations/useChangeCategoriesPosition";
import { useCategories } from "./queries/useCategories";

export default function CategoriasOrdenar() {
  const pageTitle = "Ordenar categorias";

  const { data, isLoading } = useCategories();
  const { mutateAsync, isPending } = useChangeCategoriesPosition();
  const { goToCategorias } = useGoTo();

  async function handleSave(items: CategoryResponse[]) {
    await mutateAsync(
      items.map((item, index) => ({ id: item.id, newPosition: index + 1 })),
    );
    goToCategorias();
  }

  return (
    <SortPage
      title={pageTitle}
      breadcrumbs={[
        { title: "Categorias", path: paths.categorias() },
        { title: pageTitle },
      ]}
      backPath={paths.categorias()}
      data={data}
      isLoading={isLoading}
      isSaving={isPending}
      onSave={handleSave}
      renderItem={(item) => (
        <Typography variant="body2" fontWeight={500} noWrap>
          {item.name}
        </Typography>
      )}
    />
  );
}
