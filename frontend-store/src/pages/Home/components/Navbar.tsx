import { useGoTo } from "@hooks/useGoTo";
import { env } from "@libs/env";

import Container from "@components/Container";
import Logo from "@components/Logo";

export default function Navbar() {
  const { goToHome } = useGoTo();

  return (
    <nav className="h-appbar border-divider bg-paper/85 fixed inset-x-0 top-0 z-20 border-b backdrop-blur-md">
      <Container className="flex h-full items-center justify-between gap-4">
        <button
          type="button"
          aria-label="Página inicial"
          onClick={() => goToHome()}
        >
          <Logo />
        </button>

        <button
          type="button"
          onClick={() => window.open(env.urlRedirectRegister, "_blank")}
          className="bg-primary hover:bg-primary-dark shadow-floating rounded-full px-4 py-2 text-xs font-bold text-white transition duration-200 hover:-translate-y-0.5 sm:text-sm"
        >
          Cadastre sua loja
        </button>
      </Container>
    </nav>
  );
}
