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

import { useCreateTable } from "./mutations/useCreateTable";
import { useUpdateTable } from "./mutations/useUpdateTable";
import { useTables } from "./queries/useTables";

const schema = z.object({
  name: z
    .string({ message: "Informe o Nome" })
    .trim()
    .min(1, "Informe o Nome")
    .max(50),
});

type DataType = z.infer<typeof schema>;

export default function MesasForm() {
  const { tableId } = useParams();
  const isEdit = !!tableId;
  const pageTitle = isEdit ? "Editar mesa" : "Nova mesa";

  const { data, isFetching } = useTables({ enabled: isEdit });
  const table = data?.find((d) => d.id === tableId);

  const { mutateAsync: createAsync, isPending: isPendingCreate } =
    useCreateTable();
  const { mutateAsync: updateAsync, isPending: isPendingUpdate } =
    useUpdateTable();
  const { goToMesas } = useGoTo();

  const form = useForm<DataType>({
    resolver: zodResolver(schema),
    values: table ? { name: table.name } : undefined,
    defaultValues: { name: "" },
  });

  async function onSubmit(d: DataType) {
    if (tableId) {
      await updateAsync({ tableId, name: d.name });
    } else {
      await createAsync(d);
    }
    goToMesas();
  }

  return (
    <PageContainer
      title={pageTitle}
      breadcrumbs={[
        { title: "Mesas", path: paths.mesas() },
        { title: pageTitle },
      ]}
    >
      <FormProvider {...form}>
        <SectionCard
          title="Informações"
          subtitle="Cada mesa tem o seu QR Code; quem pede por ele está no local"
          sx={{ position: "relative" }}
        >
          <FetchingLoading loading={isFetching} />
          <Stack gap={2}>
            <TextField
              required
              label="Nome"
              name="name"
              placeholder="Ex.: 5, 12, Varanda 2, Balcão"
              autoFocus
              slotProps={{ htmlInput: { maxLength: 50 } }}
            />
            <Stack direction="row" gap={1} justifyContent="end">
              <Button component={Link} to={paths.mesas()} variant="outlined">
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
