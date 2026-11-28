import { Store } from "lucide-react";

export default function EmptyStores() {
  return (
    <div className="rounded-card border-muted-strong bg-paper/70 col-span-full flex flex-col items-center gap-3 border border-dashed px-6 py-12 text-center">
      <div className="bg-primary/10 text-primary flex size-12 items-center justify-center rounded-full">
        <Store className="size-6" />
      </div>
      <div className="flex flex-col gap-1">
        <span className="font-display text-text-primary text-lg font-extrabold">
          Ainda não existem lojas cadastradas
        </span>
        <span className="text-text-secondary text-sm">
          Que tal ser o primeiro? Cadastre sua loja e apareça por aqui.
        </span>
      </div>
    </div>
  );
}
