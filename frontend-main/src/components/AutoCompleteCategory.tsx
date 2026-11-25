import { useCategories } from "@pages/Categorias/queries/useCategories";

import AutoComplete from "./AutoComplete";

interface AutoCompleteCategoryProps {
  name: string;
  label?: string;
}

export default function AutoCompleteCategory({
  name,
  label = "Categoria",
}: AutoCompleteCategoryProps) {
  const { data, isLoading } = useCategories();

  return (
    <AutoComplete
      options={data ?? []}
      isLoading={isLoading}
      label={label}
      name={name}
      idField="id"
      renderOptions={(d) => d.name}
    />
  );
}
