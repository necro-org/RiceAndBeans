import { useGoTo } from "@hooks/useGoTo";
import { env } from "@libs/env";

import Container from "@components/Container";

export default function Navbar() {
  const { goToHome } = useGoTo();

  return (
    <nav className="h-appbar border-divider bg-paper/80 fixed inset-x-0 top-0 z-20 border-b backdrop-blur-md">
      <Container className="flex h-full items-center justify-between gap-4">
        <button
          type="button"
          className="flex items-center gap-2"
          onClick={() => goToHome()}
        >
          <img
            src="/rice-and-beans-logo.svg"
            className="h-10"
            alt="Logo Rice&Beans"
          />
          <span className="text-text-primary text-base font-bold tracking-tight whitespace-nowrap sm:text-lg">
            Rice&Beans
          </span>
        </button>

        <button
          type="button"
          onClick={() => window.open(env.urlRedirectRegister, "_blank")}
          className="bg-primary hover:bg-primary-dark shadow-primary/25 rounded-full px-4 py-2 text-xs font-semibold text-white shadow-md transition duration-200 hover:-translate-y-0.5 sm:text-sm"
        >
          Cadastre sua loja
        </button>
      </Container>
    </nav>
  );
}
