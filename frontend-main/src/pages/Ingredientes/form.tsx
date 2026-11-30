import { Button, Stack } from "@mui/material";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useParams } from "react-router";

import FetchingLoading from "@components/FetchingLoading";
import FormProvider from "@components/FormProvider";
import PageContainer from "@components/PageContainer";
import SectionCard from "@components/SectionCard";
import TextField from "@components/TextField";
import { useGoTo } from "@hooks/useGoTo";
import { paths } from "@libs/paths";

import { useCreateIngredient } from "./mutations/useCreateIngredient";
import { useUpdateIngredient } from "./mutations/useUpdateIngredient";
import { useIngredients } from "./queries/useIngredients";

const schema = z.object({
  name: z
    .string({ message: "Informe o Nome" })
    .trim()
    .min(1, "Informe o Nome")
    .max(100),
});

type DataType = z.infer<typeof schema>;

export default function IngredientesForm() {
  const { ingredientId } = useParams();
  const isEdit = !!ingredientId;
  const pageTitle = isEdit ? "Editar ingrediente" : "Novo ingrediente";

  const { data, isFetching } = useIngredients({ enabled: isEdit });
  const ingredient = data?.find((d) => d.id === ingredientId);

  const { mutateAsync: createAsync, isPending: isPendingCreate } =
    useCreateIngredient();
  const { mutateAsync: updateAsync, isPending: isPendingUpdate } =
    useUpdateIngredient();
  const { goToIngredientes } = useGoTo();

  const form = useForm<DataType>({
    resolver: zodResolver(schema),
    values: ingredient ? { name: ingredient.name } : undefined,
    defaultValues: { name: "" },
  });

  async function onSubmit(d: DataType) {
    if (ingredientId) {
      await updateAsync({ ingredientId, name: d.name });
    } else {
      await createAsync(d);
    }
    goToIngredientes();
  }

  return (
    <PageContainer
      title={pageTitle}
      breadcrumbs={[
        { title: "Ingredientes", path: paths.ingredientes() },
        { title: pageTitle },
      ]}
    >
      <FormProvider {...form}>
        <SectionCard
          title="Informações"
          subtitle="Ingredientes compõem os produtos e podem ser retirados pelo cliente"
          sx={{ position: "relative" }}
        >
          <FetchingLoading loading={isFetching} />
          <Stack gap={2}>
            <TextField required label="Nome" name="name" autoFocus />
            <Stack direction="row" gap={1} justifyContent="end">
              <Button
                component={Link}
                to={paths.ingredientes()}
                variant="outlined"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                loading={isPendingCreate || isPendingUpdate}
                onClick={form.handleSubmit(onSubmit)}
              >
                Salvar
              </Button>
            </Stack>
          </Stack>
        </SectionCard>
      </FormProvider>
    </PageContainer>
  );
}
