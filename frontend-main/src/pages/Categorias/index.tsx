import { Button, Stack } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import SwapVertRoundedIcon from "@mui/icons-material/SwapVertRounded";
import { GridActionsCellItem } from "@mui/x-data-grid";
import { Link } from "react-router";

import DataTable from "@components/DataTable";
import GridEditAction from "@components/GridEditAction";
import PageContainer from "@components/PageContainer";
import { useGoTo } from "@hooks/useGoTo";
import { confirmDelete } from "@libs/alert";
import { paths } from "@libs/paths";

import { useDeleteCategory } from "./mutations/useDeleteCategory";
import { useCategories } from "./queries/useCategories";
import { formatAvailability } from "./utils/formatAvailability";

export default function Categorias() {
  const pageTitle = "Categorias";

  const { data, isLoading, isFetching } = useCategories();
  const { mutateAsync } = useDeleteCategory();
  const { goTo } = useGoTo();

  return (
    <PageContainer
      title={pageTitle}
      breadcrumbs={[{ title: pageTitle }]}
      actions={
        <Stack direction="row" gap={1}>
          <Button
            variant="outlined"
            startIcon={<SwapVertRoundedIcon />}
            component={Link}
            to={paths.categoriasOrdenar()}
          >
            Ordenar
          </Button>
          <Button
            startIcon={<AddIcon />}
            component={Link}
            to={paths.categoriasForm()}
          >
            Adicionar
          </Button>
        </Stack>
      }
    >
      <DataTable
        tableKey="categories"
        data={data}
        isLoading={isLoading}
        isFetching={isFetching}
        onKeyDown={(key, row) => {
          if (key === "+") goTo(paths.categoriasForm());
          if (key === "F2") goTo(paths.categoriasForm(row.id));
          if (key === "Delete")
            confirmDelete(async () => await mutateAsync(row.id));
        }}
        columns={[
          { field: "name", headerName: "Nome", flex: 1 },
          {
            field: "availableDays",
            headerName: "Disponibilidade",
            flex: 1,
            sortable: false,
            valueGetter: (_, row) => formatAvailability(row),
          },
          {
            field: "id",
            type: "actions",
            align: "right",
            getActions: ({ row }) => [
              <GridEditAction
                key="edit-item"
                to={paths.categoriasForm(row.id)}
              />,
              <GridActionsCellItem
                key="delete-item"
                icon={<DeleteIcon />}
                label="Remover"
                onClick={() =>
                  confirmDelete(async () => await mutateAsync(row.id))
                }
              />,
            ],
          },
        ]}
      />
    </PageContainer>
  );
}
