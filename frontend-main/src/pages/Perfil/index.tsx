import { Button, Grid, Stack } from "@mui/material";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import FetchingLoading from "@components/FetchingLoading";
import FormProvider from "@components/FormProvider";
import ImageUpload from "@components/ImageUpload";
import PageContainer from "@components/PageContainer";
import SectionCard from "@components/SectionCard";
import TextField from "@components/TextField";

import RemoveAccountCard from "./components/RemoveAccountCard";
import { useUpdateUser } from "./mutations/useUpdateUser";
import { useUploadUserImage } from "./mutations/useUploadUserImage";
import { useGeneralData } from "./queries/useGeneralData";

const schema = z.object({
  name: z.string({ message: "Informe o Nome" }).min(1, "Informe o Nome"),
});

type DataType = z.infer<typeof schema>;

export default function Perfil() {
  const pageTitle = "Meu perfil";

  const { data, isFetching } = useGeneralData();
  const { mutateAsync, isPending } = useUpdateUser();
  const { mutateAsync: uploadAsync, isPending: isPendingUpload } =
    useUploadUserImage();

  const form = useForm<DataType>({
    resolver: zodResolver(schema),
    values: data ? { name: data.name } : undefined,
    defaultValues: { name: "" },
  });

  async function onSubmit(d: DataType) {
    await mutateAsync(d);
  }

  return (
    <PageContainer title={pageTitle} breadcrumbs={[{ title: pageTitle }]}>
      <Stack gap={2}>
        <FormProvider {...form}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 8 }}>
              <SectionCard
                title="Dados pessoais"
                subtitle="Essa é a sua conta pessoal"
                sx={{ position: "relative", height: "100%" }}
              >
                <FetchingLoading loading={isFetching} />
                <Stack gap={2}>
                  <TextField label="Nome" name="name" required />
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
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <SectionCard title="Foto" subtitle="Exibida no menu do usuário">
                <ImageUpload
                  shape="circular"
                  src={data?.urlImage}
                  alt={data?.name ?? "Foto do perfil"}
                  isLoading={isPendingUpload}
                  onChange={uploadAsync}
                />
              </SectionCard>
            </Grid>
          </Grid>
        </FormProvider>
        <RemoveAccountCard />
      </Stack>
    </PageContainer>
  );
}
