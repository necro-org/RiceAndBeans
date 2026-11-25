import { ArrowRight } from "lucide-react";

import StoreAvatar from "./StoreAvatar";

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
      className="group rounded-card border-divider bg-paper shadow-card hover:border-primary/30 hover:shadow-card-hover flex w-full items-center gap-4 border p-4 text-left transition duration-200 hover:-translate-y-0.5"
    >
      <StoreAvatar image={image} alt={`Logo da loja ${name}`} />

      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span
          title={name}
          className="text-text-primary line-clamp-1 text-base font-semibold"
        >
          {name}
        </span>
        <span className="text-text-secondary group-hover:text-primary flex items-center gap-1 text-sm font-medium transition">
          Ver cardápio
          <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </button>
  );
}
