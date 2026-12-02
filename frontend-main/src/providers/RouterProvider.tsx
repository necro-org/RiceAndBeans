import {
  Navigate,
  createBrowserRouter,
  RouterProvider as RouterProviderLib,
} from "react-router";

import MainLayout from "@layouts/main-layout";
import PublicLayout from "@layouts/public-layout";
import { paths } from "@libs/paths";

import Login from "@pages/Login";
import Register from "@pages/Register";
import ForgotPassword from "@pages/ForgotPassword";
import RecoverPassword from "@pages/RecoverPassword";
import ConfirmEmail from "@pages/ConfirmEmail";
import Version from "@pages/Version";
import Painel from "@pages/Painel";
import Loja from "@pages/Loja";
import Perfil from "@pages/Perfil";
import Categorias from "@pages/Categorias";
import CategoriasForm from "@pages/Categorias/form";
import CategoriasOrdenar from "@pages/Categorias/ordenar";
import Produtos from "@pages/Produtos";
import ProdutosForm from "@pages/Produtos/form";
import ProdutosOrdenar from "@pages/Produtos/ordenar";
import Ingredientes from "@pages/Ingredientes";
import IngredientesForm from "@pages/Ingredientes/form";
import Adicionais from "@pages/Adicionais";
import AdicionaisForm from "@pages/Adicionais/form";
import Pedidos from "@pages/Pedidos";
import Comandas from "@pages/Comandas";
import Historico from "@pages/Historico";
import Mesas from "@pages/Mesas";
import MesasForm from "@pages/Mesas/form";
import MesasOrdenar from "@pages/Mesas/ordenar";
import QrCode from "@pages/QrCode";

const router = createBrowserRouter([
  { path: "/version", Component: Version },
  { path: "/confirm-email", Component: ConfirmEmail },
  { path: "/recover-password", Component: RecoverPassword },
  {
    Component: PublicLayout,
    children: [
      { path: paths.login(), Component: Login },
      { path: paths.register(), Component: Register },
      { path: paths.forgotPassword(), Component: ForgotPassword },
    ],
  },
  {
    Component: MainLayout,
    children: [
      { path: paths.painel(), Component: Painel },
      { path: paths.loja(), Component: Loja },
      { path: paths.perfil(), Component: Perfil },
      { path: paths.categorias(), Component: Categorias },
      { path: paths.categoriasForm(), Component: CategoriasForm },
      { path: paths.categoriasOrdenar(), Component: CategoriasOrdenar },
      { path: "/categorias/:categoryId", Component: CategoriasForm },
      { path: paths.produtos(), Component: Produtos },
      { path: paths.produtosForm(), Component: ProdutosForm },
      { path: paths.produtosOrdenar(), Component: ProdutosOrdenar },
      { path: "/produtos/:productId", Component: ProdutosForm },
      { path: paths.ingredientes(), Component: Ingredientes },
      { path: paths.ingredientesForm(), Component: IngredientesForm },
      { path: "/ingredientes/:ingredientId", Component: IngredientesForm },
      { path: paths.adicionais(), Component: Adicionais },
      { path: paths.adicionaisForm(), Component: AdicionaisForm },
      { path: "/adicionais/:optionGroupId", Component: AdicionaisForm },
      { path: paths.pedidos(), Component: Pedidos },
      { path: paths.comandas(), Component: Comandas },
      { path: paths.historico(), Component: Historico },
      { path: paths.mesas(), Component: Mesas },
      { path: paths.mesasForm(), Component: MesasForm },
      { path: paths.mesasOrdenar(), Component: MesasOrdenar },
      { path: "/mesas/:tableId", Component: MesasForm },
      { path: paths.qrCode(), Component: QrCode },
      { path: "*", element: <Navigate to={paths.painel()} replace /> },
    ],
  },
]);

export default function RouterProvider() {
  return <RouterProviderLib router={router} />;
}
