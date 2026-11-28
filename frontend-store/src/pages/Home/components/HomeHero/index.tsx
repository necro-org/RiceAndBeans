import { ReceiptText, ShoppingBag, Smartphone } from "lucide-react";

import Container from "@components/Container";

import HomeHighlight from "./components/HomeHighlight";

export default function HomeHero() {
  return (
    <section className="bg-brand-glow border-divider overflow-hidden border-b">
      <Container className="flex flex-col items-center gap-10 py-12 sm:py-16 md:flex-row md:justify-between">
        <div className="flex max-w-xl flex-col gap-5">
          <span className="bg-paper/80 text-secondary-dark ring-divider flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-bold tracking-[0.1em] uppercase ring-1">
            <span className="bg-secondary size-2 rounded-full" />
            Cardápio digital
          </span>
          <h1 className="font-display text-text-primary text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl">
            Escolha, peça e acompanhe{" "}
            <span className="text-primary">direto da mesa</span>
          </h1>
          <p className="text-text-secondary text-base sm:text-lg">
            Deslize pelo cardápio com fotos e preços, monte seu pedido e veja
            quando ele sai da cozinha.
          </p>

          <div className="flex flex-wrap gap-2">
            <HomeHighlight
              icon={<Smartphone className="size-4" />}
              label="Pelo celular"
              tone="primary"
            />
            <HomeHighlight
              icon={<ShoppingBag className="size-4" />}
              label="Sem fila"
              tone="accent"
            />
            <HomeHighlight
              icon={<ReceiptText className="size-4" />}
              label="Comanda ao vivo"
              tone="secondary"
            />
          </div>
        </div>

        <div className="relative flex shrink-0 items-center justify-center">
          <span className="bg-accent/30 absolute size-56 rounded-full blur-2xl sm:size-72" />
          <span className="bg-paper ring-divider absolute size-48 rounded-full ring-1 sm:size-64" />
          <img
            src="/rice-and-beans-mark.svg"
            alt=""
            aria-hidden
            className="relative size-40 drop-shadow-[0_12px_20px_rgba(74,44,29,0.2)] sm:size-52"
          />
        </div>
      </Container>
    </section>
  );
}
