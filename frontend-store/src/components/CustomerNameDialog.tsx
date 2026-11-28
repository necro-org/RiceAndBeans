import { useState } from "react";

import { inputClassName, primaryButtonClassName } from "@libs/styles";

import { useCreateCustomer } from "@pages/Profile/mutations/useCreateCustomer";

interface CustomerNameDialogProps {
  companyId: string;
  onIdentified: (customerId: string) => void;
}

export default function CustomerNameDialog({
  companyId,
  onIdentified,
}: CustomerNameDialogProps) {
  const [name, setName] = useState("");

  const { mutateAsync, isPending } = useCreateCustomer();

  const trimmedName = name.trim();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!trimmedName) return;

    const customer = await mutateAsync({ companyId, name: trimmedName });
    onIdentified(customer.id);
  }

  return (
    <div className="bg-bean/40 fixed inset-0 z-50 flex items-end justify-center p-4 backdrop-blur-sm sm:items-center">
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="customer-name-title"
        onSubmit={handleSubmit}
        className="bg-paper flex w-full max-w-sm flex-col gap-5 overflow-hidden rounded-[28px] shadow-[0_12px_40px_rgba(74,44,29,0.25)]"
      >
        <div className="bg-brand-glow flex flex-col items-center gap-3 px-6 pt-8 pb-2 text-center">
          <img
            src="/rice-and-beans-mark.svg"
            alt=""
            aria-hidden
            className="size-20 drop-shadow-md"
          />
          <div className="flex flex-col gap-1">
            <h2
              id="customer-name-title"
              className="font-display text-text-primary text-2xl font-extrabold tracking-tight"
            >
              Bem-vindo!
            </h2>
            <p className="text-text-secondary text-sm">
              Como podemos te chamar? Seu nome identifica sua comanda.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 px-6 pb-6">
          <input
            autoFocus
            value={name}
            maxLength={100}
            placeholder="Seu nome"
            autoComplete="given-name"
            onChange={(event) => setName(event.target.value)}
            className={inputClassName}
          />

          <button
            type="submit"
            disabled={!trimmedName || isPending}
            className={`${primaryButtonClassName} text-base`}
          >
            {isPending ? "Entrando..." : "Ver cardápio"}
          </button>
        </div>
      </form>
    </div>
  );
}
