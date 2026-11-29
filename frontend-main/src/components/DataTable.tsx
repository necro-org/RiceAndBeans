import { DataGrid } from "@mui/x-data-grid";
import type {
  GridColDef,
  GridEventListener,
  GridRowsProp,
  GridValidRowModel,
} from "@mui/x-data-grid";
import { Box, type SxProps, type Theme } from "@mui/material";

import FetchingLoading from "./FetchingLoading";
import {
  defaultPaginationModel,
  useTablePaginationStore,
} from "@stores/tablePaginationStore";

interface DataTableProps<TData extends GridValidRowModel> {
  tableKey: string;
  data?: GridRowsProp<TData>;
  columns: GridColDef<TData>[];
  isLoading: boolean;
  isFetching: boolean;
  onKeyDown?: (key: string, row: TData) => void;
  onRowClick?: (row: TData) => void;
  sx?: SxProps<Theme>;
}

export default function DataTable<TData extends GridValidRowModel>({
  tableKey,
  data,
  columns,
  isLoading,
  isFetching,
  onKeyDown,
  onRowClick,
  sx,
}: DataTableProps<TData>) {
  const paginationModel = useTablePaginationStore(
    (state) => state.paginations[tableKey] ?? defaultPaginationModel,
  );
  const setPagination = useTablePaginationStore((state) => state.setPagination);

  const handleCellKeyDown: GridEventListener<"cellKeyDown"> = (
    params,
    event,
  ) => {
    onKeyDown?.(event.key, params.row as TData);
  };

  return (
    <Box sx={{ position: "relative" }}>
      <FetchingLoading loading={isFetching && !isLoading} />
      <DataGrid
        autoHeight
        loading={isLoading}
        columns={columns}
        rows={data ?? []}
        paginationModel={paginationModel}
        onPaginationModelChange={(model) => setPagination(tableKey, model)}
        onCellKeyDown={handleCellKeyDown}
        onRowClick={
          onRowClick ? (params) => onRowClick(params.row as TData) : undefined
        }
        density="compact"
        disableColumnMenu
        disableRowSelectionOnClick
        pageSizeOptions={[10, 25, 50, 100]}
        localeText={{
          noRowsLabel: "Nenhum registro encontrado",
          paginationRowsPerPage: "Linhas por página",
          paginationDisplayedRows: ({ from, to, count }) =>
            `${from}-${to} de ${count}`,
        }}
        sx={{
          ...(onRowClick && { "& .MuiDataGrid-row": { cursor: "pointer" } }),
          ...sx,
        }}
      />
    </Box>
  );
}
