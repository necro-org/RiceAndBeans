import { useState } from "react";
import { ImageOff } from "lucide-react";

import { fieldClassName, primaryButtonClassName } from "@libs/styles";
import QuantityStepper from "@components/QuantityStepper";
import { useTableSession } from "@hooks/useTableSession";
import { formatToCurrency } from "@utils/currency";

import { useAddCartItem } from "@pages/Cart/mutations/useAddCartItem";

import type { GetStoreProductResponse } from "@pages/Store/api/types/GetStoreProductResponse";

import IngredientsCustomizer from "./components/IngredientsCustomizer";
import OptionGroupSection from "./components/OptionGroupSection";

interface AddToCartFormProps {
  product: GetStoreProductResponse;
  customerId: string;
  onAdded: () => void;
}

const noteMaxLength = 250;

export default function AddToCartForm({
  product,
  customerId,
  onAdded,
}: AddToCartFormProps) {
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");
  const [ingredientQuantities, setIngredientQuantities] = useState<
    Record<string, number>
  >({});
  const [optionQuantities, setOptionQuantities] = useState<
    Record<string, number>
  >({});

  const { mutateAsync, isPending } = useAddCartItem();
  const { tableId } = useTableSession();

  const optionsPrice = product.optionGroups
    .flatMap((optionGroup) => optionGroup.options)
    .reduce(
      (sum, option) => sum + option.price * (optionQuantities[option.id] ?? 0),
      0,
    );
  const unitPrice = product.price + optionsPrice;

  const pendingRequiredGroups = product.optionGroups.filter(
    (optionGroup) =>
      optionGroup.options.reduce(
        (sum, option) => sum + (optionQuantities[option.id] ?? 0),
        0,
      ) < optionGroup.minSelections,
  );
  const canSubmit = !isPending && pendingRequiredGroups.length === 0;

  function changeOptionQuantities(updates: Record<string, number>) {
    setOptionQuantities((current) => ({ ...current, ...updates }));
  }

  function changeIngredientQuantity(ingredientId: string, value: number) {
    setIngredientQuantities((current) => ({
      ...current,
      [ingredientId]: value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const ingredients = product.ingredients
      .filter(
        (ingredient) =>
          (ingredientQuantities[ingredient.id] ?? ingredient.quantity) <
          ingredient.quantity,
      )
      .map((ingredient) => ({
        ingredientId: ingredient.id,
        quantity: ingredientQuantities[ingredient.id],
      }));

    const options = Object.entries(optionQuantities)
      .filter(([, optionQuantity]) => optionQuantity > 0)
      .map(([optionId, optionQuantity]) => ({
        optionId,
        quantity: optionQuantity,
      }));

    await mutateAsync({
      customerId,
      productId: product.id,
      quantity,
      note: note.trim() || null,
      ingredients,
      options,
      tableId,
    });
    onAdded();
  }

  return (
    <form onSubmit={handleSubmit} className="flex h-full flex-col">
      <div className="flex flex-1 flex-col gap-5 px-5 pb-4">
        <div className="flex gap-4">
          {product.urlImage ? (
            <img
              src={product.urlImage}
              alt={product.name}
              className="size-24 shrink-0 rounded-2xl object-cover"
            />
          ) : (
            <span className="bg-muted text-text-disabled flex size-24 shrink-0 items-center justify-center rounded-2xl">
              <ImageOff className="size-7" />
            </span>
          )}
          <div className="flex min-w-0 flex-col gap-1.5">
            <span className="bg-secondary/10 text-secondary-dark w-fit rounded-full px-2.5 py-0.5 text-xs font-semibold">
              {product.categoryName}
            </span>
            <h2 className="font-display text-text-primary line-clamp-2 text-xl leading-tight font-extrabold tracking-tight">
              {product.name}
            </h2>
            <span className="text-text-primary text-base font-extrabold tabular-nums">
              <span className="text-primary text-sm">R$</span>{" "}
              {formatToCurrency(product.price)}
            </span>
          </div>
        </div>

        {product.optionGroups.map((optionGroup) => (
          <OptionGroupSection
            key={optionGroup.id}
            optionGroup={optionGroup}
            quantities={optionQuantities}
            disabled={isPending}
            onChange={changeOptionQuantities}
          />
        ))}

        {product.ingredients.length > 0 && (
          <IngredientsCustomizer
            ingredients={product.ingredients}
            quantities={ingredientQuantities}
            disabled={isPending}
            onChange={changeIngredientQuantity}
          />
        )}

        <label className="flex flex-col gap-1.5">
          <span className="text-text-primary text-sm font-semibold">
            Alguma observação?
          </span>
          <textarea
            value={note}
            maxLength={noteMaxLength}
            rows={3}
            placeholder="Ex.: sem cebola, ponto da carne..."
            onChange={(event) => setNote(event.target.value)}
            className={`${fieldClassName} resize-none py-3 text-sm`}
          />
          <span className="text-text-secondary self-end text-xs tabular-nums">
            {note.length}/{noteMaxLength}
          </span>
        </label>
      </div>

      <footer className="border-divider bg-paper sticky bottom-0 z-10 flex items-center gap-3 border-t p-4 shadow-[0_-8px_24px_rgba(74,44,29,0.08)]">
        <QuantityStepper
          value={quantity}
          disabled={isPending}
          onChange={setQuantity}
        />
        <button
          type="submit"
          disabled={!canSubmit}
          title={
            pendingRequiredGroups.length > 0
              ? `Escolha: ${pendingRequiredGroups.map((x) => x.name).join(", ")}`
              : undefined
          }
          className={`${primaryButtonClassName} flex flex-1 items-center justify-between px-5 text-sm`}
        >
          <span>
            {isPending
              ? "Adicionando..."
              : pendingRequiredGroups.length > 0
                ? "Faça as escolhas"
                : "Adicionar"}
          </span>
          <span className="tabular-nums">
            R$ {formatToCurrency(unitPrice * quantity)}
          </span>
        </button>
      </footer>
    </form>
  );
}
