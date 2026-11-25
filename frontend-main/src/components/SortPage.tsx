import { useState } from "react";

import { Button, Stack } from "@mui/material";
import { Link } from "react-router";

import PageContainer, { type Breadcrumb } from "./PageContainer";
import SectionCard from "./SectionCard";
import SortableList from "./SortableList";

interface SortableItem {
  id: string;
}

interface SortPageProps<TData extends SortableItem> {
  title: string;
  breadcrumbs: Breadcrumb[];
  backPath: string;
  data?: TData[];
  isLoading: boolean;
  isSaving: boolean;
  renderItem: (item: TData) => React.ReactNode;
  onSave: (items: TData[]) => Promise<void>;
}

export default function SortPage<TData extends SortableItem>({
  title,
  breadcrumbs,
  backPath,
  data,
  isLoading,
  isSaving,
  renderItem,
  onSave,
}: SortPageProps<TData>) {
  const [sortedItems, setSortedItems] = useState<TData[] | null>(null);

  const items = sortedItems ?? data ?? [];

  return (
    <PageContainer title={title} breadcrumbs={breadcrumbs}>
      <SectionCard
        title="Ordem no cardápio"
        subtitle="Arraste os itens para definir a ordem exibida aos clientes"
      >
        <Stack gap={2}>
          <SortableList
            items={items}
            isLoading={isLoading}
            onChange={setSortedItems}
            renderItem={renderItem}
          />
          <Stack direction="row" gap={1} justifyContent="end">
            <Button component={Link} to={backPath} variant="outlined">
              Cancelar
            </Button>
            <Button
              loading={isSaving}
              disabled={!sortedItems}
              onClick={() => onSave(items)}
            >
              Salvar ordem
            </Button>
          </Stack>
        </Stack>
      </SectionCard>
    </PageContainer>
  );
}
