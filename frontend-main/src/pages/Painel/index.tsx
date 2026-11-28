import { Grid, Stack, Typography } from "@mui/material";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import CategoryRoundedIcon from "@mui/icons-material/CategoryRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import RestaurantMenuRoundedIcon from "@mui/icons-material/RestaurantMenuRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import SwapVertRoundedIcon from "@mui/icons-material/SwapVertRounded";

import PageContainer from "@components/PageContainer";
import StatCard from "@components/StatCard";
import useAuth from "@hooks/useAuth";
import { paths } from "@libs/paths";
import { formatCurrency } from "@utils/index";
import { useCategories } from "@pages/Categorias/queries/useCategories";
import { useCompany } from "@pages/Loja/queries/useCompany";
import { useProducts } from "@pages/Produtos/queries/useProducts";

import type { SetupStep } from "./types/SetupStep";
import PainelHero from "./components/PainelHero";
import QuickActionCard from "./components/QuickActionCard";
import SetupChecklist from "./components/SetupChecklist";

const QUICK_ACTIONS = [
  {
    title: "Novo produto",
    description: "Adicione um prato ou bebida ao cardápio",
    to: paths.produtosForm(),
    icon: <AddCircleOutlineRoundedIcon />,
    color: "primary",
  },
  {
    title: "Nova categoria",
    description: "Agrupe os produtos do jeito que o cliente procura",
    to: paths.categoriasForm(),
    icon: <CategoryRoundedIcon />,
    color: "secondary",
  },
  {
    title: "Ordenar cardápio",
    description: "Escolha o que aparece primeiro para o cliente",
    to: paths.produtosOrdenar(),
    icon: <SwapVertRoundedIcon />,
    color: "warning",
  },
  {
    title: "Dados da loja",
    description: "Atualize nome, descrição e logo",
    to: paths.loja(),
    icon: <StorefrontRoundedIcon />,
    color: "info",
  },
] as const;

export default function Painel() {
  const { user } = useAuth();
  const { data: categories, isLoading: isLoadingCategories } = useCategories();
  const { data: products, isLoading: isLoadingProducts } = useProducts();
  const { data: company, isLoading: isLoadingCompany } = useCompany();

  const firstName = user?.name.split(" ")[0];
  const categoriesCount = categories?.length ?? 0;
  const productsCount = products?.length ?? 0;
  const averagePrice = productsCount
    ? (products ?? []).reduce((total, product) => total + product.price, 0) /
      productsCount
    : 0;

  const setupSteps: SetupStep[] = [
    {
      title: "Conte sobre a loja",
      description: "Uma descrição curta aparece na abertura do cardápio",
      to: paths.loja(),
      done: !!company?.description,
    },
    {
      title: "Envie o logo",
      description: "Ajuda o cliente a reconhecer sua loja",
      to: paths.loja(),
      done: !!company?.urlImage,
    },
    {
      title: "Crie a primeira categoria",
      description: "Ex.: Pratos, Bebidas, Sobremesas",
      to: paths.categoriasForm(),
      done: categoriesCount > 0,
    },
    {
      title: "Cadastre o primeiro produto",
      description: "Com foto, descrição e preço",
      to: paths.produtosForm(),
      done: productsCount > 0,
    },
  ];

  const isLoadingSetup =
    isLoadingCompany || isLoadingCategories || isLoadingProducts;
  const isSetupComplete = setupSteps.every((step) => step.done);
  const showChecklist = !isLoadingSetup && !isSetupComplete;

  return (
    <PageContainer>
      <Stack gap={3}>
        <PainelHero firstName={firstName} company={company} />

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: showChecklist ? 8 : 12 }}>
            <Stack gap={3}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <StatCard
                    label="Categorias"
                    value={String(categoriesCount)}
                    caption="no cardápio"
                    icon={<CategoryRoundedIcon />}
                    color="secondary"
                    loading={isLoadingCategories}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <StatCard
                    label="Produtos"
                    value={String(productsCount)}
                    caption="disponíveis para os clientes"
                    icon={<RestaurantMenuRoundedIcon />}
                    loading={isLoadingProducts}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <StatCard
                    label="Preço médio"
                    value={formatCurrency(averagePrice)}
                    caption="dos itens do cardápio"
                    icon={<PaymentsRoundedIcon />}
                    color="warning"
                    loading={isLoadingProducts}
                  />
                </Grid>
              </Grid>

              <Stack gap={1.5}>
                <Typography variant="h6">Atalhos</Typography>
                <Grid container spacing={2}>
                  {QUICK_ACTIONS.map((action) => (
                    <Grid
                      key={action.title}
                      size={{ xs: 12, sm: 6, md: showChecklist ? 6 : 3 }}
                    >
                      <QuickActionCard
                        title={action.title}
                        description={action.description}
                        to={action.to}
                        icon={action.icon}
                        color={action.color}
                      />
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Stack>
          </Grid>

          {showChecklist ? (
            <Grid size={{ xs: 12, lg: 4 }}>
              <SetupChecklist steps={setupSteps} />
            </Grid>
          ) : null}
        </Grid>
      </Stack>
    </PageContainer>
  );
}
