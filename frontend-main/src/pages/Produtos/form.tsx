import { Button, Grid, Stack } from "@mui/material";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useParams } from "react-router";

import AutoCompleteCategory from "@components/AutoCompleteCategory";
import CurrencyTextField from "@components/CurrencyTextField";
import FetchingLoading from "@components/FetchingLoading";
import FormProvider from "@components/FormProvider";
import ImageUpload from "@components/ImageUpload";
import PageContainer from "@components/PageContainer";
import SectionCard from "@components/SectionCard";
import TextField from "@components/TextField";
import { useGoTo } from "@hooks/useGoTo";
import { paths } from "@libs/paths";

import IngredientsField from "./components/IngredientsField";
import OptionGroupsField from "./components/OptionGroupsField";
import { useCreateProduct } from "./mutations/useCreateProduct";
import { useUpdateProduct } from "./mutations/useUpdateProduct";
import { useUploadProductImage } from "./mutations/useUploadProductImage";
import { useProduct } from "./queries/useProduct";

const schema = z.object({
  name: z.string({ message: "Informe o Nome" }).min(1, "Informe o Nome"),
  price: z.number({ message: "Informe o Preço" }),
  categoryId: z.string().nullish(),
  description: z.string().max(500).nullish(),
  ingredients: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      quantity: z.number().int().min(1).max(99),
    }),
  ),
  optionGroups: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      minSelections: z.number(),
      maxSelections: z.number(),
    }),
  ),
});

type DataType = z.infer<typeof schema>;

export default function ProdutosForm() {
  const { productId } = useParams();
  const isEdit = !!productId;
  const pageTitle = isEdit ? "Editar produto" : "Novo produto";

  const { data, isFetching } = useProduct(productId);
  const { mutateAsync: createAsync, isPending: isPendingCreate } =
    useCreateProduct();
  const { mutateAsync: updateAsync, isPending: isPendingUpdate } =
    useUpdateProduct();
  const { mutateAsync: uploadAsync, isPending: isPendingUpload } =
    useUploadProductImage();
  const { goToProdutos } = useGoTo();

  const form = useForm<DataType>({
    resolver: zodResolver(schema),
    values: data
      ? {
          name: data.name,
          price: data.price,
          categoryId: data.categoryId,
          description: data.description,
          ingredients: data.ingredients,
          optionGroups: data.optionGroups,
        }
      : undefined,
    defaultValues: {
      name: "",
      categoryId: null,
      description: "",
      ingredients: [],
      optionGroups: [],
    },
  });

  async function onSubmit({ optionGroups, ...d }: DataType) {
    const ingredients = d.ingredients.map((ingredient) => ({
      ingredientId: ingredient.id,
      quantity: ingredient.quantity,
    }));
    const optionGroupIds = optionGroups.map((optionGroup) => optionGroup.id);

    if (productId) {
      await updateAsync({ productId, ...d, ingredients, optionGroupIds });
    } else {
      await createAsync({ ...d, ingredients, optionGroupIds });
    }
    goToProdutos();
  }

  return (
    <PageContainer
      title={pageTitle}
      breadcrumbs={[
        { title: "Produtos", path: paths.produtos() },
        { title: pageTitle },
      ]}
    >
      <FormProvider {...form}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 8 }}>
            <SectionCard
              title="Informações"
              subtitle="Dados exibidos no cardápio da loja"
              sx={{ position: "relative" }}
            >
              <FetchingLoading loading={isFetching} />
              <Stack gap={2}>
                <TextField required label="Nome" name="name" autoFocus />
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 8 }}>
                    <AutoCompleteCategory name="categoryId" />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <CurrencyTextField
                      required
                      label="Preço"
                      name="price"
                      prefix="R$ "
                      fullWidth
                    />
                  </Grid>
                </Grid>
                <TextField
                  label="Descrição"
                  name="description"
                  multiline
                  minRows={4}
                  slotProps={{ htmlInput: { maxLength: 500 } }}
                />
                <IngredientsField name="ingredients" />
                <OptionGroupsField name="optionGroups" />
                <Stack direction="row" gap={1} justifyContent="end">
                  <Button
                    component={Link}
                    to={paths.produtos()}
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
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <SectionCard title="Foto" subtitle="Imagem principal do produto">
              <ImageUpload
                src={data?.urlImage}
                alt={data?.name ?? "Foto do produto"}
                disabled={!productId}
                isLoading={isPendingUpload}
                helperText={
                  productId
                    ? "Formatos aceitos: JPG, PNG ou WEBP"
                    : "Salve o produto para adicionar uma foto"
                }
                onChange={(file) =>
                  uploadAsync({ productId: productId as string, file })
                }
              />
            </SectionCard>
          </Grid>
        </Grid>
      </FormProvider>
    </PageContainer>
  );
}
