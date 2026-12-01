import { Button, Grid, Stack } from "@mui/material";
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

import OptionsField from "./components/OptionsField";
import { useCreateOptionGroup } from "./mutations/useCreateOptionGroup";
import { useUpdateOptionGroup } from "./mutations/useUpdateOptionGroup";
import { useOptionGroups } from "./queries/useOptionGroups";

const schema = z
  .object({
    name: z
      .string({ message: "Informe o Nome" })
      .trim()
      .min(1, "Informe o Nome")
      .max(100),
    minSelections: z
      .number({ message: "Informe o mínimo" })
      .int()
      .min(0, "O mínimo não pode ser negativo"),
    maxSelections: z
      .number({ message: "Informe o máximo" })
      .int()
      .min(1, "O máximo deve ser pelo menos 1"),
    options: z
      .array(
        z.object({
          id: z.string().nullable(),
          name: z
            .string({ message: "Informe o nome" })
            .trim()
            .min(1, "Informe o nome")
            .max(100),
          price: z
            .number({ message: "Informe o preço" })
            .min(0, "Preço inválido"),
          maxQuantity: z
            .number({ message: "Informe o máximo" })
            .int()
            .min(1, "Mínimo 1")
            .max(99, "Máximo 99"),
        }),
      )
      .min(1, "Informe ao menos uma opção"),
  })
  .refine((d) => d.maxSelections >= d.minSelections, {
    message: "O máximo deve ser maior ou igual ao mínimo",
    path: ["maxSelections"],
  })
  .refine(
    (d) =>
      d.options.reduce((sum, option) => sum + option.maxQuantity, 0) >=
      d.minSelections,
    {
      message: "As opções não permitem atingir o mínimo de escolhas",
      path: ["minSelections"],
    },
  );

type DataType = z.infer<typeof schema>;

export default function AdicionaisForm() {
  const { optionGroupId } = useParams();
  const isEdit = !!optionGroupId;
  const pageTitle = isEdit
    ? "Editar grupo de adicionais"
    : "Novo grupo de adicionais";

  const { data, isFetching } = useOptionGroups({ enabled: isEdit });
  const optionGroup = data?.find((d) => d.id === optionGroupId);

  const { mutateAsync: createAsync, isPending: isPendingCreate } =
    useCreateOptionGroup();
  const { mutateAsync: updateAsync, isPending: isPendingUpdate } =
    useUpdateOptionGroup();
  const { goToAdicionais } = useGoTo();

  const form = useForm<DataType>({
    resolver: zodResolver(schema),
    values: optionGroup
      ? {
          name: optionGroup.name,
          minSelections: optionGroup.minSelections,
          maxSelections: optionGroup.maxSelections,
          options: optionGroup.options.map((option) => ({
            id: option.id,
            name: option.name,
            price: option.price,
            maxQuantity: option.maxQuantity,
          })),
        }
      : undefined,
    defaultValues: {
      name: "",
      minSelections: 0,
      maxSelections: 1,
      options: [{ id: null, name: "", price: 0, maxQuantity: 1 }],
    },
  });

  async function onSubmit(d: DataType) {
    if (optionGroupId) {
      await updateAsync({ optionGroupId, ...d });
    } else {
      await createAsync(d);
    }
    goToAdicionais();
  }

  return (
    <PageContainer
      title={pageTitle}
      breadcrumbs={[
        { title: "Adicionais", path: paths.adicionais() },
        { title: pageTitle },
      ]}
    >
      <FormProvider {...form}>
        <SectionCard
          title="Informações"
          subtitle="Mínimo 0 deixa o grupo opcional. Mínimo 1 ou mais torna a escolha obrigatória."
          sx={{ position: "relative" }}
        >
          <FetchingLoading loading={isFetching} />
          <Stack gap={2}>
            <TextField
              required
              label="Nome do grupo"
              name="name"
              placeholder="Ex.: Escolha a proteína, Adicionais"
              autoFocus
            />
            <Grid container spacing={2}>
              <Grid size={{ xs: 6 }}>
                <TextField
                  required
                  label="Mínimo de escolhas"
                  name="minSelections"
                  type="number"
                  fullWidth
                  slotProps={{ htmlInput: { min: 0 } }}
                />
              </Grid>
              <Grid size={{ xs: 6 }}>
                <TextField
                  required
                  label="Máximo de escolhas"
                  name="maxSelections"
                  type="number"
                  fullWidth
                  slotProps={{ htmlInput: { min: 1 } }}
                />
              </Grid>
            </Grid>
            <OptionsField />
            <Stack direction="row" gap={1} justifyContent="end">
              <Button
                component={Link}
                to={paths.adicionais()}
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
