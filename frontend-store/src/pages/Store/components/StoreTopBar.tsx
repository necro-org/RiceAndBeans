import { LayoutGrid, Search } from "lucide-react";

import LinearProgress from "@components/LinearProgress";

interface StoreTopBarProps {
  name?: string;
  urlImage?: string | null;
  isFetching: boolean;
  onClickTitle: () => void;
  onClickCategories: () => void;
  onClickSearch: () => void;
}

const iconButton =
  "flex size-10 items-center justify-center rounded-full bg-muted text-text-primary transition hover:bg-muted-strong";

export default function StoreTopBar({
  name,
  urlImage,
  isFetching,
  onClickTitle,
  onClickCategories,
  onClickSearch,
}: StoreTopBarProps) {
  const title = name || "Rice&Beans";

  return (
    <header className="border-divider bg-paper/90 z-10 shrink-0 border-b backdrop-blur-md">
      <div className="flex items-center justify-between gap-3 px-4 py-2.5">
        <button
          type="button"
          className="flex min-w-0 items-center gap-2.5"
          onClick={onClickTitle}
        >
          <img
            src={urlImage || "/rice-and-beans-mark.svg"}
            alt={title}
            className="bg-muted ring-divider size-9 shrink-0 rounded-full object-cover ring-1"
          />
          <span
            className="font-display text-text-primary line-clamp-1 text-left text-lg font-extrabold tracking-tight"
            title={title}
          >
            {title}
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-label="Categorias"
            className={iconButton}
            onClick={onClickCategories}
          >
            <LayoutGrid className="size-[18px]" />
          </button>
          <button
            type="button"
            aria-label="Buscar no cardápio"
            className={iconButton}
            onClick={onClickSearch}
          >
            <Search className="size-[18px]" />
          </button>
        </div>
      </div>
      <LinearProgress active={isFetching} />
    </header>
  );
}
