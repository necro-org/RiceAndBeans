import { useState } from "react";
import {
  Autocomplete,
  FormHelperText,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Controller } from "react-hook-form";

import SortableList from "@components/SortableList";
import type { OptionGroupResponse } from "@pages/Adicionais/api/types/OptionGroupResponse";
import { useOptionGroups } from "@pages/Adicionais/queries/useOptionGroups";

import OptionGroupRow from "./components/OptionGroupRow";

interface SelectedOptionGroup {
  id: string;
  name: string;
  minSelections: number;
  maxSelections: number;
}

interface OptionGroupsFieldProps {
  name: string;
}

export default function OptionGroupsField({ name }: OptionGroupsFieldProps) {
  const [inputValue, setInputValue] = useState("");

  const { data, isLoading } = useOptionGroups();

  return (
    <Controller
      name={name}
      render={({ field }) => {
        const selected: SelectedOptionGroup[] = field.value ?? [];

        function update(next: SelectedOptionGroup[]) {
          field.onChange(next);
        }

        return (
          <Stack gap={1.5}>
            <Autocomplete<OptionGroupResponse, false>
              value={null}
              blurOnSelect
              inputValue={inputValue}
              onInputChange={(_, value) => setInputValue(value)}
              options={(data ?? []).filter(
                (option) => !selected.some((x) => x.id === option.id),
              )}
              loading={isLoading}
              getOptionLabel={(option) => option.name}
              onChange={(_, value) => {
                setInputValue("");
                if (!value) return;
                update([
                  ...selected,
                  {
                    id: value.id,
                    name: value.name,
                    minSelections: value.minSelections,
                    maxSelections: value.maxSelections,
                  },
                ]);
              }}
              noOptionsText="Nenhum grupo disponível. Cadastre em Cardápio → Adicionais."
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Adicionais"
                  placeholder="Busque um grupo de adicionais"
                />
              )}
            />

            {selected.length > 0 ? (
              <SortableList
                items={selected}
                onChange={update}
                renderItem={(optionGroup) => (
                  <OptionGroupRow
                    optionGroup={optionGroup}
                    onRemove={() =>
                      update(selected.filter((x) => x.id !== optionGroup.id))
                    }
                  />
                )}
              />
            ) : (
              <Typography variant="body2" color="text.secondary">
                Nenhum grupo de adicionais no produto.
              </Typography>
            )}

            <FormHelperText sx={{ mx: 1.75, mt: 0 }}>
              Grupos que o cliente escolhe ao pedir, na ordem exibida.
            </FormHelperText>
          </Stack>
        );
      }}
    />
  );
}
