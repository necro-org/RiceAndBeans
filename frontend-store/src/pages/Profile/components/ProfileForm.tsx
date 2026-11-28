import { useState } from "react";
import { Check } from "lucide-react";

import { inputClassName, primaryButtonClassName } from "@libs/styles";

import PhoneTextField from "@components/PhoneTextField";

import type { CustomerResponse } from "../api/types/CustomerResponse";
import { useUpdateCustomer } from "../mutations/useUpdateCustomer";

interface ProfileFormProps {
  customer: CustomerResponse;
}

const phoneDigitsLength = 11;

export default function ProfileForm({ customer }: ProfileFormProps) {
  const [name, setName] = useState(customer.name);
  const [phone, setPhone] = useState(customer.phone ?? "");

  const { mutateAsync, isPending, isSuccess, reset } = useUpdateCustomer();

  const trimmedName = name.trim();
  const isPhoneIncomplete =
    phone.length > 0 && phone.length < phoneDigitsLength;
  const hasChanges =
    trimmedName !== customer.name || phone !== (customer.phone ?? "");
  const canSave = !!trimmedName && !isPhoneIncomplete && hasChanges;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave) return;

    await mutateAsync({
      customerId: customer.id,
      name: trimmedName,
      phone: phone || null,
    });
  }

  function handleChange(setter: (value: string) => void, value: string) {
    setter(value);
    if (isSuccess) reset();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-4">
      <label className="flex flex-col gap-1.5">
        <span className="text-text-primary text-sm font-semibold">Nome</span>
        <input
          value={name}
          maxLength={100}
          autoComplete="name"
          onChange={(event) => handleChange(setName, event.target.value)}
          className={inputClassName}
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-text-primary text-sm font-semibold">
          Telefone
        </span>
        <PhoneTextField
          value={phone}
          onChange={(digits) => handleChange(setPhone, digits)}
          className={inputClassName}
        />
        {isPhoneIncomplete && (
          <span className="text-accent-dark text-xs font-semibold">
            Informe o telefone completo com DDD
          </span>
        )}
      </label>

      <button
        type="submit"
        disabled={!canSave || isPending}
        className={`${primaryButtonClassName} mt-2 text-base`}
      >
        {isPending ? "Salvando..." : "Salvar"}
      </button>

      {isSuccess && !hasChanges && (
        <p className="text-secondary-dark flex items-center justify-center gap-1.5 text-sm font-medium">
          <Check className="size-4" />
          Dados atualizados
        </p>
      )}
    </form>
  );
}
