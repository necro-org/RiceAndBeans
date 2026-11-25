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

import { useCreateCategory } from "./mutations/useCreateCategory";
import { useUpdateCategory } from "./mutations/useUpdateCategory";
import { useCategories } from "./queries/useCategories";

const schema = z.object({
  name: z.string({ message: "Informe o Nome" }).min(1, "Informe o Nome"),
});

type DataType = z.infer<typeof schema>;

export default function CategoriasForm() {
  const { categoryId } = useParams();
  const isEdit = !!categoryId;
  const pageTitle = isEdit ? "Editar categoria" : "Nova categoria";

  const { data, isFetching } = useCategories({ enabled: isEdit });
  const category = data?.find((d) => d.id === categoryId);

  const { mutateAsync: createAsync, isPending: isPendingCreate } =
    useCreateCategory();
  const { mutateAsync: updateAsync, isPending: isPendingUpdate } =
    useUpdateCategory();
  const { goToCategorias } = useGoTo();

  const form = useForm<DataType>({
    resolver: zodResolver(schema),
    values: category ? { name: category.name } : undefined,
    defaultValues: { name: "" },
  });

  async function onSubmit(d: DataType) {
    if (categoryId) {
      await updateAsync({ categoryId, name: d.name });
    } else {
      await createAsync(d);
    }
    goToCategorias();
  }

  return (
    <PageContainer
      title={pageTitle}
      breadcrumbs={[
        { title: "Categorias", path: paths.categorias() },
        { title: pageTitle },
      ]}
    >
      <FormProvider {...form}>
        <SectionCard
          title="Informações"
          subtitle="As categorias agrupam os produtos no cardápio"
          sx={{ position: "relative" }}
        >
          <FetchingLoading loading={isFetching} />
          <Stack gap={2}>
            <TextField required label="Nome" name="name" autoFocus />
            <Stack direction="row" gap={1} justifyContent="end">
              <Button
                component={Link}
                to={paths.categorias()}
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
