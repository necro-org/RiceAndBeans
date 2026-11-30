import { Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { GridActionsCellItem } from "@mui/x-data-grid";
import { Link } from "react-router";

import DataTable from "@components/DataTable";
import GridEditAction from "@components/GridEditAction";
import PageContainer from "@components/PageContainer";
import { useGoTo } from "@hooks/useGoTo";
import { confirmDelete } from "@libs/alert";
import { paths } from "@libs/paths";

import { useDeleteIngredient } from "./mutations/useDeleteIngredient";
import { useIngredients } from "./queries/useIngredients";

export default function Ingredientes() {
  const pageTitle = "Ingredientes";

  const { data, isLoading, isFetching } = useIngredients();
  const { mutateAsync } = useDeleteIngredient();
  const { goTo } = useGoTo();

  return (
    <PageContainer
      title={pageTitle}
      breadcrumbs={[{ title: pageTitle }]}
      actions={
        <Button
          startIcon={<AddIcon />}
          component={Link}
          to={paths.ingredientesForm()}
        >
          Adicionar
        </Button>
      }
    >
      <DataTable
        tableKey="ingredients"
        data={data}
        isLoading={isLoading}
        isFetching={isFetching}
        onKeyDown={(key, row) => {
          if (key === "+") goTo(paths.ingredientesForm());
          if (key === "F2") goTo(paths.ingredientesForm(row.id));
          if (key === "Delete")
            confirmDelete(async () => await mutateAsync(row.id));
        }}
        columns={[
          { field: "name", headerName: "Nome", flex: 1 },
          {
            field: "id",
            type: "actions",
            align: "right",
            getActions: ({ row }) => [
              <GridEditAction
                key="edit-item"
                to={paths.ingredientesForm(row.id)}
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
