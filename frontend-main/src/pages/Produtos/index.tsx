import { Button, Chip, Stack, Typography } from "@mui/material";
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
import { formatCurrency } from "@utils/index";

import { useDeleteProduct } from "./mutations/useDeleteProduct";
import { useProducts } from "./queries/useProducts";

export default function Produtos() {
  const pageTitle = "Produtos";

  const { data, isLoading, isFetching } = useProducts();
  const { mutateAsync } = useDeleteProduct();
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
            to={paths.produtosOrdenar()}
          >
            Ordenar
          </Button>
          <Button
            startIcon={<AddIcon />}
            component={Link}
            to={paths.produtosForm()}
          >
            Adicionar
          </Button>
        </Stack>
      }
    >
      <DataTable
        tableKey="products"
        data={data}
        isLoading={isLoading}
        isFetching={isFetching}
        onKeyDown={(key, row) => {
          if (key === "+") goTo(paths.produtosForm());
          if (key === "F2") goTo(paths.produtosForm(row.id));
          if (key === "Delete")
            confirmDelete(async () => await mutateAsync(row.id));
        }}
        columns={[
          {
            field: "name",
            headerName: "Nome",
            flex: 1,
            minWidth: 160,
            renderCell: ({ value }) => (
              <Typography variant="body2" fontWeight={600} noWrap>
                {value}
              </Typography>
            ),
          },
          {
            field: "description",
            headerName: "Descrição",
            flex: 2,
            minWidth: 200,
          },
          {
            field: "categoryName",
            headerName: "Categoria",
            width: 160,
            renderCell: ({ value }) =>
              value ? (
                <Chip
                  label={value}
                  size="small"
                  color="secondary"
                  variant="outlined"
                />
              ) : null,
          },
          {
            field: "price",
            headerName: "Preço",
            width: 120,
            align: "right",
            headerAlign: "right",
            valueFormatter: (value: number) => formatCurrency(value),
          },
          {
            field: "id",
            type: "actions",
            align: "right",
            getActions: ({ row }) => [
              <GridEditAction
                key="edit-item"
                to={paths.produtosForm(row.id)}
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
