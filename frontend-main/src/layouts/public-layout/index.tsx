import { Navigate, Outlet } from "react-router";

import useAuth from "@hooks/useAuth";
import { paths } from "@libs/paths";

export default function PublicLayout() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to={paths.painel()} replace />;
  }

  return <Outlet />;
}
