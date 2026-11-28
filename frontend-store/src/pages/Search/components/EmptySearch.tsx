import { SearchX } from "lucide-react";

import EmptyState from "@components/EmptyState";
import SecondaryButton from "@components/SecondaryButton";

interface EmptySearchProps {
  query: string;
  hasFilters: boolean;
  onClear: () => void;
}

function getDescription(query: string, hasFilters: boolean) {
  if (query)
    return `Não encontramos nada para "${query}". Tente outra palavra ou categoria.`;
  if (hasFilters) return "Nenhum produto nesta categoria.";
  return "Esta loja ainda não tem produtos no cardápio.";
}

export default function EmptySearch({
  query,
  hasFilters,
  onClear,
}: EmptySearchProps) {
  return (
    <EmptyState
      icon={<SearchX className="size-8" />}
      title="Nada por aqui"
      description={getDescription(query, hasFilters)}
      action={
        hasFilters && (
          <SecondaryButton onClick={onClear}>Limpar filtros</SecondaryButton>
        )
      }
    />
  );
}
