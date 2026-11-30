import { useState } from "react";
import {
  Autocomplete,
  FormHelperText,
  Stack,
  TextField,
  Typography,
  createFilterOptions,
} from "@mui/material";
import { Controller } from "react-hook-form";

import SortableList from "@components/SortableList";
import type { IngredientResponse } from "@pages/Ingredientes/api/types/IngredientResponse";
import { useCreateIngredient } from "@pages/Ingredientes/mutations/useCreateIngredient";
import { useIngredients } from "@pages/Ingredientes/queries/useIngredients";
import type { ProductIngredientResponse } from "@pages/Produtos/api/types/ProductIngredientResponse";

import IngredientRow from "./components/IngredientRow";

interface IngredientOption extends IngredientResponse {
  newIngredientName?: string;
}

interface IngredientsFieldProps {
  name: string;
}

const filter = createFilterOptions<IngredientOption>();

function sameName(a: string, b: string) {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

export default function IngredientsField({ name }: IngredientsFieldProps) {
  const [inputValue, setInputValue] = useState("");

  const { data, isLoading } = useIngredients();
  const { mutateAsync: createAsync, isPending } = useCreateIngredient();

  const catalog = data ?? [];

  async function resolveIngredient(
    value: string | IngredientOption,
  ): Promise<IngredientResponse | null> {
    if (typeof value !== "string" && !value.newIngredientName) {
      return { id: value.id, name: value.name };
    }

    const ingredientName = (
      typeof value === "string" ? value : value.newIngredientName!
    ).trim();

    if (!ingredientName) return null;

    const existing = catalog.find((x) => sameName(x.name, ingredientName));

    if (existing) return existing;

    try {
      return await createAsync({ name: ingredientName });
    } catch {
      return null;
    }
  }

  return (
    <Controller
      name={name}
      render={({ field, fieldState }) => {
        const selected: ProductIngredientResponse[] = field.value ?? [];

        function update(next: ProductIngredientResponse[]) {
          field.onChange(next);
        }

        return (
          <Stack gap={1.5}>
            <Autocomplete<IngredientOption, false, false, true>
              freeSolo
              selectOnFocus
              handleHomeEndKeys
              blurOnSelect
              value={null}
              inputValue={inputValue}
              onInputChange={(_, value) => setInputValue(value)}
              options={catalog.filter(
                (option) => !selected.some((x) => x.id === option.id),
              )}
              loading={isLoading || isPending}
              disabled={isPending}
              getOptionLabel={(option) =>
                typeof option === "string" ? option : option.name
              }
              renderOption={(props, option) => {
                const { key, ...optionProps } = props;
                return (
                  <li key={key} {...optionProps}>
                    {option.newIngredientName
                      ? `Cadastrar "${option.newIngredientName}"`
                      : option.name}
                  </li>
                );
              }}
              filterOptions={(options, params) => {
                const filtered = filter(options, params);
                const typed = params.inputValue.trim();
                const alreadyExists = catalog.some((x) =>
                  sameName(x.name, typed),
                );

                if (typed && !alreadyExists) {
                  filtered.push({
                    id: "",
                    name: typed,
                    newIngredientName: typed,
                  });
                }

                return filtered;
              }}
              onChange={async (_, value) => {
                if (!value) return;

                const ingredient = await resolveIngredient(value);

                setInputValue("");

                if (!ingredient || selected.some((x) => x.id === ingredient.id))
                  return;

                update([...selected, { ...ingredient, quantity: 1 }]);
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Composição"
                  placeholder="Busque ou cadastre um ingrediente"
                  error={!!fieldState.error}
                />
              )}
            />

            {selected.length > 0 ? (
              <SortableList
                items={selected}
                onChange={update}
                renderItem={(ingredient) => (
                  <IngredientRow
                    ingredient={ingredient}
                    onQuantityChange={(quantity) =>
                      update(
                        selected.map((x) =>
                          x.id === ingredient.id ? { ...x, quantity } : x,
                        ),
                      )
                    }
                    onRemove={() =>
                      update(selected.filter((x) => x.id !== ingredient.id))
                    }
                  />
                )}
              />
            ) : (
              <Typography variant="body2" color="text.secondary">
                Nenhum ingrediente na composição.
              </Typography>
            )}

            <FormHelperText error={!!fieldState.error} sx={{ mx: 1.75, mt: 0 }}>
              {fieldState.error?.message ??
                "Itens que vêm no produto, na ordem exibida ao cliente. Arraste para reordenar."}
            </FormHelperText>
          </Stack>
        );
      }}
    />
  );
}
