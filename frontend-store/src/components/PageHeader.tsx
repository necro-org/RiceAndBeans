import { ChevronLeft } from "lucide-react";

import LinearProgress from "@components/LinearProgress";

interface PageHeaderProps {
  onBack: () => void;
  isFetching?: boolean;
  children: React.ReactNode;
}

export default function PageHeader({
  onBack,
  isFetching = false,
  children,
}: PageHeaderProps) {
  return (
    <header className="border-divider bg-paper/90 sticky top-0 z-10 w-full border-b backdrop-blur-md">
      <div className="flex items-center gap-2 px-3 py-3">
        <button
          type="button"
          aria-label="Voltar"
          onClick={onBack}
          className="text-text-primary flex size-10 shrink-0 items-center justify-center rounded-full transition hover:bg-stone-100"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
      <LinearProgress active={isFetching} />
    </header>
  );
}
