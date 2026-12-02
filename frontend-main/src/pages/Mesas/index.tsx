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

import { useDeleteTable } from "./mutations/useDeleteTable";
import { useTables } from "./queries/useTables";

export default function Mesas() {
  const pageTitle = "Mesas";

  const { data, isLoading, isFetching } = useTables();
  const { mutateAsync } = useDeleteTable();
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
            to={paths.mesasOrdenar()}
          >
            Ordenar
          </Button>
          <Button
            startIcon={<AddIcon />}
            component={Link}
            to={paths.mesasForm()}
          >
            Adicionar
          </Button>
        </Stack>
      }
    >
      <DataTable
        tableKey="tables"
        data={data}
        isLoading={isLoading}
        isFetching={isFetching}
        onKeyDown={(key, row) => {
          if (key === "+") goTo(paths.mesasForm());
          if (key === "F2") goTo(paths.mesasForm(row.id));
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
              <GridEditAction key="edit-item" to={paths.mesasForm(row.id)} />,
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
