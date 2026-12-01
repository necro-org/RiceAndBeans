import { Button, FormHelperText, Stack, Typography } from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { useFieldArray, useFormContext } from "react-hook-form";

import SortableList from "@components/SortableList";

import OptionRow from "./components/OptionRow";

interface SortableOption {
  id: string;
  index: number;
}

function findMove(previous: SortableOption[], next: SortableOption[]) {
  const first = next.findIndex((item, index) => item.id !== previous[index].id);
  const last =
    next.length -
    1 -
    [...next]
      .reverse()
      .findIndex(
        (item, index) => item.id !== previous[previous.length - 1 - index].id,
      );

  return next[first].id === previous[last].id
    ? { from: last, to: first }
    : { from: first, to: last };
}

export default function OptionsField() {
  const { control, formState } = useFormContext();
  const { fields, append, remove, move } = useFieldArray({
    control,
    name: "options",
    keyName: "key",
  });

  const items: SortableOption[] = fields.map((field, index) => ({
    id: field.key,
    index,
  }));

  const arrayError =
    formState.errors.options?.root?.message ??
    formState.errors.options?.message;

  return (
    <Stack gap={1.5}>
      <Typography variant="body2" fontWeight={600}>
        Opções
      </Typography>

      <SortableList
        items={items}
        onChange={(next) => {
          const { from, to } = findMove(items, next);
          move(from, to);
        }}
        renderItem={(item) => (
          <OptionRow
            index={item.index}
            canRemove={fields.length > 1}
            onRemove={() => remove(item.index)}
          />
        )}
      />

      {typeof arrayError === "string" ? (
        <FormHelperText error sx={{ m: 0 }}>
          {arrayError}
        </FormHelperText>
      ) : null}

      <Button
        variant="outlined"
        startIcon={<AddRoundedIcon />}
        sx={{ alignSelf: "flex-start" }}
        onClick={() => append({ id: null, name: "", price: 0, maxQuantity: 1 })}
      >
        Adicionar opção
      </Button>
    </Stack>
  );
}
