import { Autocomplete, CircularProgress, TextField } from "@mui/material";
import { Controller, useFormContext, type FieldError } from "react-hook-form";

interface AutoCompleteProps<TData> {
  label: string;
  name: string;
  options: TData[];
  renderOptions: (d: TData) => string;
  isLoading?: boolean;
  idField: keyof TData extends string ? keyof TData : never;
  required?: boolean;
  onChange?: (d: string | null) => void;
  value?: string | null;
  error?: FieldError;
}

function AutoCompleteDefault<TData>({
  label,
  name,
  options,
  renderOptions,
  isLoading,
  idField,
  required,
  onChange,
  value,
  error,
}: AutoCompleteProps<TData>) {
  const selectedOption = options.find((d) => d[idField] === value) || null;

  return (
    <Autocomplete
      fullWidth
      onChange={(_, obj) => onChange?.(obj ? (obj[idField] as string) : null)}
      value={selectedOption}
      getOptionLabel={renderOptions}
      getOptionKey={(d) => d[idField] as string}
      isOptionEqualToValue={(option, selected) =>
        option[idField] === selected[idField]
      }
      options={options}
      loading={isLoading}
      openText="Abrir"
      clearText="Limpar"
      closeText="Fechar"
      loadingText="Carregando..."
      noOptionsText="Sem opções"
      renderInput={(params) => (
        <TextField
          {...params}
          name={name}
          helperText={error ? error.message : null}
          error={!!error}
          label={label}
          required={required}
          slotProps={{
            input: {
              ...params.InputProps,
              endAdornment: (
                <>
                  {isLoading ? (
                    <CircularProgress color="inherit" size={20} />
                  ) : null}
                  {params.InputProps.endAdornment}
                </>
              ),
            },
          }}
        />
      )}
    />
  );
}

export default function AutoComplete<TData>({
  name,
  ...rest
}: AutoCompleteProps<TData>) {
  const form = useFormContext();

  if (!form) {
    return <AutoCompleteDefault {...rest} name={name} />;
  }

  return (
    <Controller
      name={name}
      render={({ field, fieldState }) => (
        <AutoCompleteDefault
          {...rest}
          name={name}
          onChange={field.onChange}
          value={field.value}
          error={fieldState.error}
        />
      )}
    />
  );
}
