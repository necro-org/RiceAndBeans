import { Typography } from "@mui/material";

import SortPage from "@components/SortPage";
import { useGoTo } from "@hooks/useGoTo";
import { paths } from "@libs/paths";

import type { TableResponse } from "./api/types/TableResponse";
import { useChangeTablesPosition } from "./mutations/useChangeTablesPosition";
import { useTables } from "./queries/useTables";

export default function MesasOrdenar() {
  const pageTitle = "Ordenar mesas";

  const { data, isLoading } = useTables();
  const { mutateAsync, isPending } = useChangeTablesPosition();
  const { goToMesas } = useGoTo();

  async function handleSave(items: TableResponse[]) {
    await mutateAsync(
      items.map((item, index) => ({ id: item.id, newPosition: index + 1 })),
    );
    goToMesas();
  }

  return (
    <SortPage
      title={pageTitle}
      breadcrumbs={[
        { title: "Mesas", path: paths.mesas() },
        { title: pageTitle },
      ]}
      backPath={paths.mesas()}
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
