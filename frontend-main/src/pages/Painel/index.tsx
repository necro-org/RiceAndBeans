import {
  Avatar,
  Card,
  CardActionArea,
  CardContent,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import CategoryRoundedIcon from "@mui/icons-material/CategoryRounded";
import RestaurantMenuRoundedIcon from "@mui/icons-material/RestaurantMenuRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import SwapVertRoundedIcon from "@mui/icons-material/SwapVertRounded";
import { Link } from "react-router";

import PageContainer from "@components/PageContainer";
import StatCard from "@components/StatCard";
import useAuth from "@hooks/useAuth";
import { paths } from "@libs/paths";
import { useCategories } from "@pages/Categorias/queries/useCategories";
import { useCompany } from "@pages/Loja/queries/useCompany";
import { useProducts } from "@pages/Produtos/queries/useProducts";

const QUICK_ACTIONS = [
  {
    title: "Novo produto",
    description: "Adicione um item ao cardápio",
    to: paths.produtosForm(),
    icon: <AddCircleOutlineRoundedIcon />,
  },
  {
    title: "Nova categoria",
    description: "Organize os produtos por grupos",
    to: paths.categoriasForm(),
    icon: <CategoryRoundedIcon />,
  },
  {
    title: "Ordenar cardápio",
    description: "Defina a ordem de exibição dos produtos",
    to: paths.produtosOrdenar(),
    icon: <SwapVertRoundedIcon />,
  },
  {
    title: "Dados da loja",
    description: "Atualize nome, endereço e logo",
    to: paths.loja(),
    icon: <StorefrontRoundedIcon />,
  },
];

export default function Painel() {
  const { user } = useAuth();
  const { data: categories, isLoading: isLoadingCategories } = useCategories();
  const { data: products, isLoading: isLoadingProducts } = useProducts();
  const { data: company, isLoading: isLoadingCompany } = useCompany();

  const firstName = user?.name.split(" ")[0];

  return (
    <PageContainer
      title={firstName ? `Olá, ${firstName}!` : "Bem-vindo!"}
      breadcrumbs={[{ title: "Painel" }]}
    >
      <Stack gap={3}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <StatCard
              label="Loja"
              value={company?.name ?? "-"}
              caption={company?.path ? `/${company.path}` : undefined}
              icon={<StorefrontRoundedIcon />}
              color="secondary"
              loading={isLoadingCompany}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <StatCard
              label="Categorias"
              value={String(categories?.length ?? 0)}
              caption="cadastradas no cardápio"
              icon={<CategoryRoundedIcon />}
              loading={isLoadingCategories}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <StatCard
              label="Produtos"
              value={String(products?.length ?? 0)}
              caption="disponíveis para os clientes"
              icon={<RestaurantMenuRoundedIcon />}
              color="success"
              loading={isLoadingProducts}
            />
          </Grid>
        </Grid>

        <Stack gap={1.5}>
          <Typography variant="subtitle1">Atalhos</Typography>
          <Grid container spacing={2}>
            {QUICK_ACTIONS.map((action) => (
              <Grid key={action.title} size={{ xs: 12, sm: 6, md: 3 }}>
                <Card sx={{ height: "100%" }}>
                  <CardActionArea
                    component={Link}
                    to={action.to}
                    sx={{ height: "100%" }}
                  >
                    <CardContent>
                      <Stack gap={1.5}>
                        <Avatar
                          variant="rounded"
                          sx={(theme) => ({
                            width: 40,
                            height: 40,
                            borderRadius: 2.5,
                            color: theme.palette.primary.main,
                            backgroundColor: alpha(
                              theme.palette.primary.main,
                              0.1,
                            ),
                          })}
                        >
                          {action.icon}
                        </Avatar>
                        <Stack>
                          <Typography variant="subtitle2">
                            {action.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {action.description}
                          </Typography>
                        </Stack>
                      </Stack>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Stack>
      </Stack>
    </PageContainer>
  );
}
