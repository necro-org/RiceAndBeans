import { useNavigate } from "react-router";

import { paths } from "@libs/paths";

interface GoToEvent {
  ctrlKey: boolean;
  metaKey: boolean;
}

export function useGoTo() {
  const navigate = useNavigate();

  function goTo(path: string, event?: GoToEvent) {
    if (event?.ctrlKey || event?.metaKey) window.open(path, "_blank");
    else navigate(path);
  }

  return {
    goTo,
    goToLogin: () => goTo(paths.login()),
    goToPainel: () => goTo(paths.painel()),
    goToCategorias: () => goTo(paths.categorias()),
    goToProdutos: () => goTo(paths.produtos()),
    goToIngredientes: () => goTo(paths.ingredientes()),
    goToAdicionais: () => goTo(paths.adicionais()),
    goToMesas: () => goTo(paths.mesas()),
  };
}
