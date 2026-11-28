import { useGoTo } from "@hooks/useGoTo";

import Container from "@components/Container";
import LinearProgress from "@components/LinearProgress";

import { useStores } from "./queries/useStores";

import Navbar from "./components/Navbar";
import HomeHero from "./components/HomeHero";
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
        <HomeHero />

        <Container className="py-10">
          <div className="mb-5 flex items-end justify-between gap-3">
            <div className="flex flex-col gap-1">
              <span className="text-secondary-dark text-xs font-bold tracking-[0.14em] uppercase">
                Onde pedir
              </span>
              <h2 className="font-display text-text-primary text-2xl font-extrabold tracking-tight">
                Lojas
              </h2>
            </div>
            {!isLoading && data.length > 0 && (
              <span className="bg-paper text-text-secondary ring-divider rounded-full px-3 py-1 text-xs font-semibold ring-1">
                {data.length} {data.length === 1 ? "loja" : "lojas"}
              </span>
            )}
          </div>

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
