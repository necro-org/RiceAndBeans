import { ChevronRight } from "lucide-react";

import StoreAvatar from "./components/StoreAvatar";

interface CompanyCardProps {
  name: string;
  image?: string | null;
  onClick: () => void;
}

export default function CompanyCard({
  name,
  image,
  onClick,
}: CompanyCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group rounded-card bg-paper shadow-card hover:shadow-card-hover hover:ring-primary/25 flex w-full items-center gap-4 p-4 text-left ring-1 ring-transparent transition duration-200 hover:-translate-y-0.5"
    >
      <StoreAvatar image={image} alt={`Logo da loja ${name}`} />

      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span
          title={name}
          className="font-display text-text-primary line-clamp-1 text-lg font-extrabold tracking-tight"
        >
          {name}
        </span>
        <span className="text-text-secondary text-sm font-medium">
          Ver cardápio
        </span>
      </div>

      <span className="bg-primary/10 text-primary group-hover:bg-primary flex size-10 shrink-0 items-center justify-center rounded-full transition group-hover:text-white">
        <ChevronRight className="size-5 transition group-hover:translate-x-0.5" />
      </span>
    </button>
  );
}
