import { Button, Grid, InputAdornment, Stack } from "@mui/material";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import FetchingLoading from "@components/FetchingLoading";
import FormProvider from "@components/FormProvider";
import ImageUpload from "@components/ImageUpload";
import PageContainer from "@components/PageContainer";
import SectionCard from "@components/SectionCard";
import TextField from "@components/TextField";

import DeliverySettingsCard from "./components/DeliverySettingsCard";
import { useUpdateCompany } from "./mutations/useUpdateCompany";
import { useUploadCompanyImage } from "./mutations/useUploadCompanyImage";
import { useCompany } from "./queries/useCompany";

const schema = z.object({
  name: z
    .string({ message: "Informe o Nome da loja" })
    .min(1, "Informe o Nome da loja"),
  path: z
    .string({ message: "Informe o Caminho para acesso da loja" })
    .min(1, "Informe o Caminho para acesso da loja"),
  description: z.string().max(500).nullish(),
});

type DataType = z.infer<typeof schema>;

export default function Loja() {
  const pageTitle = "Loja";

  const { data, isFetching } = useCompany();
  const { mutateAsync, isPending } = useUpdateCompany();
  const { mutateAsync: uploadAsync, isPending: isPendingUpload } =
    useUploadCompanyImage();

  const form = useForm<DataType>({
    resolver: zodResolver(schema),
    values: data
      ? { name: data.name, path: data.path, description: data.description }
      : undefined,
    defaultValues: { name: "", path: "", description: "" },
  });

  async function onSubmit(d: DataType) {
    await mutateAsync(d);
  }

  return (
    <PageContainer title={pageTitle} breadcrumbs={[{ title: pageTitle }]}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 8 }}>
          <FormProvider {...form}>
            <SectionCard
              title="Dados da loja"
              subtitle="Informações públicas exibidas no cardápio"
              sx={{ position: "relative" }}
            >
              <FetchingLoading loading={isFetching} />
              <Stack gap={2}>
                <TextField label="Nome da loja" name="name" required />
                <TextField
                  label="Caminho para acesso da loja"
                  name="path"
                  required
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">/</InputAdornment>
                      ),
                    },
                  }}
                />
                <TextField
                  label="Descrição da loja"
                  name="description"
                  multiline
                  minRows={4}
                  slotProps={{ htmlInput: { maxLength: 500 } }}
                />
                <Stack direction="row" justifyContent="end">
                  <Button
                    type="submit"
                    loading={isPending}
                    onClick={form.handleSubmit(onSubmit)}
                  >
                    Salvar alterações
                  </Button>
                </Stack>
              </Stack>
            </SectionCard>
          </FormProvider>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <SectionCard title="Logo" subtitle="Imagem de destaque da loja">
            <ImageUpload
              src={data?.urlImage}
              alt={data?.name ?? "Logo da loja"}
              isLoading={isPendingUpload}
              helperText="Formatos aceitos: JPG, PNG ou WEBP"
              onChange={uploadAsync}
            />
          </SectionCard>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <DeliverySettingsCard company={data} isFetching={isFetching} />
        </Grid>
      </Grid>
    </PageContainer>
  );
}
