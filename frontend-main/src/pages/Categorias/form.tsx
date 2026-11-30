import { Button, FormHelperText, Stack, Typography } from "@mui/material";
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

import AvailableDaysField from "./components/AvailableDaysField";
import { useCreateCategory } from "./mutations/useCreateCategory";
import { useUpdateCategory } from "./mutations/useUpdateCategory";
import { useCategories } from "./queries/useCategories";
import { toApiTime } from "./utils/toApiTime";

const schema = z
  .object({
    name: z.string({ message: "Informe o Nome" }).min(1, "Informe o Nome"),
    availableDays: z.array(
      z.enum([
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ]),
    ),
    availableFrom: z.string().nullish(),
    availableUntil: z.string().nullish(),
  })
  .refine((d) => !!d.availableFrom === !!d.availableUntil, {
    message: "Informe o início e o fim, ou deixe os dois em branco",
    path: ["availableUntil"],
  })
  .refine(
    (d) =>
      !d.availableFrom ||
      !d.availableUntil ||
      d.availableFrom < d.availableUntil,
    {
      message: "O fim deve ser depois do início",
      path: ["availableUntil"],
    },
  );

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
    values: category
      ? {
          name: category.name,
          availableDays: category.availableDays,
          availableFrom: category.availableFrom?.slice(0, 5) ?? "",
          availableUntil: category.availableUntil?.slice(0, 5) ?? "",
        }
      : undefined,
    defaultValues: {
      name: "",
      availableDays: [],
      availableFrom: "",
      availableUntil: "",
    },
  });

  async function onSubmit(d: DataType) {
    const data = {
      name: d.name,
      availableDays: d.availableDays,
      availableFrom: toApiTime(d.availableFrom),
      availableUntil: toApiTime(d.availableUntil),
    };

    if (categoryId) {
      await updateAsync({ categoryId, ...data });
    } else {
      await createAsync(data);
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
            <AvailableDaysField name="availableDays" />
            <Stack gap={0.75}>
              <Typography variant="body2" fontWeight={600}>
                Horário disponível
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} gap={2}>
                <TextField
                  label="Início"
                  name="availableFrom"
                  type="time"
                  slotProps={{ inputLabel: { shrink: true } }}
                  fullWidth
                />
                <TextField
                  label="Fim"
                  name="availableUntil"
                  type="time"
                  slotProps={{ inputLabel: { shrink: true } }}
                  fullWidth
                />
              </Stack>
              <FormHelperText sx={{ m: 0 }}>
                Em branco: a categoria aparece o dia todo. Horário de Brasília.
              </FormHelperText>
            </Stack>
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
