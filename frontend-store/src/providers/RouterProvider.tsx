import {
  createBrowserRouter,
  RouterProvider as RouterProviderLib,
} from "react-router";

import StoreLayout from "@layouts/store-layout";

import Home from "@pages/Home";
import Store from "@pages/Store";
import Search from "@pages/Search";
import Cart from "@pages/Cart";
import Tab from "@pages/Tab";
import Profile from "@pages/Profile";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/:companyPath",
    Component: StoreLayout,
    children: [
      {
        path: "carrinho",
        Component: Cart,
      },
      {
        path: "comanda",
        Component: Tab,
      },
      {
        path: "perfil",
        Component: Profile,
      },
      {
        path: ":productName?",
        children: [
          {
            index: true,
            Component: Store,
          },
          {
            path: "buscar",
            Component: Search,
          },
        ],
      },
    ],
  },
]);

export default function RouterProvider() {
  return <RouterProviderLib router={router} />;
}
