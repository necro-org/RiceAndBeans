import {
  createBrowserRouter,
  RouterProvider as RouterProviderLib,
} from "react-router";

import StoreLayout from "@layouts/store-layout";

import Home from "@pages/Home";
import Store from "@pages/Store";
import SearchProduct from "@pages/SearchProduct";
import SearchCategory from "@pages/SearchCategory";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/:companyPath/:productName?",
    Component: StoreLayout,
    children: [
      {
        index: true,
        Component: Store,
      },
      {
        path: "pesquisar-produto",
        Component: SearchProduct,
      },
      {
        path: "pesquisar-categoria",
        Component: SearchCategory,
      },
    ],
  },
]);

export default function RouterProvider() {
  return <RouterProviderLib router={router} />;
}
