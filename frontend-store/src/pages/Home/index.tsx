import { useGoTo } from "@hooks/useGoTo";

import Container from "@components/Container";
import LinearProgress from "@components/LinearProgress";

import { useStores } from "./queries/useStores";

import Navbar from "./components/Navbar";
import CompanyCard from "./components/CompanyCard";
import CompanyCardSkeleton from "./components/CompanyCardSkeleton";
import EmptyStores from "./components/EmptyStores";
import Footer from "./components/Footer";

export default function Home() {
  const { data = [], isLoading, isFetching } = useStores();
  const { goToStore } = useGoTo();

  return (
    <div className="bg-background flex min-h-dvh flex-col">
      <Navbar />

      <div className="h-appbar shrink-0" />

      <div className="fixed inset-x-0 top-(--height-appbar) z-20">
        <LinearProgress active={isFetching} />
      </div>

      <main className="flex-1">
        <section className="bg-home-hero border-divider border-b">
          <Container className="flex flex-col gap-3 py-12 sm:py-16">
            <span className="text-primary text-xs font-bold tracking-[0.14em] uppercase">
              Cardápio digital
            </span>
            <h1 className="text-text-primary max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
              Escolha uma loja e deslize pelo cardápio
            </h1>
            <p className="text-text-secondary max-w-xl text-base">
              Veja os produtos de cada loja em um feed vertical, com fotos,
              descrições e preços.
            </p>
          </Container>
        </section>

        <Container className="py-8">
          <h2 className="text-text-primary mb-4 text-lg font-bold tracking-tight">
            Lojas
          </h2>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {isLoading ? (
              Array.from({ length: 6 }).map((_, index) => (
                <CompanyCardSkeleton key={index} />
              ))
            ) : data.length > 0 ? (
              data.map((store) => (
                <CompanyCard
                  key={store.companyId}
                  name={store.companyName}
                  image={store.companyUrlImage}
                  onClick={() => goToStore(store.companyPath)}
                />
              ))
            ) : (
              <EmptyStores />
            )}
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
