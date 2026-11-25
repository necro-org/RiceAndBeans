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

const glassButton =
  "flex size-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 backdrop-blur-md transition hover:bg-white/20";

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
    <div className="bg-feed-top pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-col pb-6 text-white">
      <LinearProgress active={isFetching} variant="dark" />
      <div className="pointer-events-auto flex items-center justify-between gap-3 px-4 pt-3">
        <button
          type="button"
          className="flex min-w-0 items-center gap-2.5"
          onClick={onClickTitle}
        >
          <img
            src={urlImage || "/rice-and-beans-logo.svg"}
            alt={title}
            className="size-9 shrink-0 rounded-full bg-white/10 object-cover ring-1 ring-white/20"
          />
          <span
            className="line-clamp-1 text-left text-base font-bold tracking-tight drop-shadow-(--drop-shadow-outline)"
            title={title}
          >
            {title}
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-label="Categorias"
            className={glassButton}
            onClick={onClickCategories}
          >
            <LayoutGrid className="size-[18px]" />
          </button>
          <button
            type="button"
            aria-label="Pesquisar produto"
            className={glassButton}
            onClick={onClickSearch}
          >
            <Search className="size-[18px]" />
          </button>
        </div>
      </div>
    </div>
  );
}
