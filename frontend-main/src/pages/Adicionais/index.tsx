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

import { useDeleteOptionGroup } from "./mutations/useDeleteOptionGroup";
import { useOptionGroups } from "./queries/useOptionGroups";
import { formatSelectionRule } from "./utils/formatSelectionRule";

export default function Adicionais() {
  const pageTitle = "Adicionais";

  const { data, isLoading, isFetching } = useOptionGroups();
  const { mutateAsync } = useDeleteOptionGroup();
  const { goTo } = useGoTo();

  return (
    <PageContainer
      title={pageTitle}
      breadcrumbs={[{ title: pageTitle }]}
      actions={
        <Button
          startIcon={<AddIcon />}
          component={Link}
          to={paths.adicionaisForm()}
        >
          Adicionar
        </Button>
      }
    >
      <DataTable
        tableKey="option-groups"
        data={data}
        isLoading={isLoading}
        isFetching={isFetching}
        onKeyDown={(key, row) => {
          if (key === "+") goTo(paths.adicionaisForm());
          if (key === "F2") goTo(paths.adicionaisForm(row.id));
          if (key === "Delete")
            confirmDelete(async () => await mutateAsync(row.id));
        }}
        columns={[
          { field: "name", headerName: "Grupo", flex: 1, minWidth: 160 },
          {
            field: "minSelections",
            headerName: "Escolhas",
            flex: 1,
            minWidth: 180,
            sortable: false,
            valueGetter: (_, row) => formatSelectionRule(row),
          },
          {
            field: "options",
            headerName: "Opções",
            flex: 1,
            minWidth: 160,
            sortable: false,
            valueGetter: (_, row) =>
              row.options.map((option) => option.name).join(", "),
          },
          {
            field: "id",
            type: "actions",
            align: "right",
            getActions: ({ row }) => [
              <GridEditAction
                key="edit-item"
                to={paths.adicionaisForm(row.id)}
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
