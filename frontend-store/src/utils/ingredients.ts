interface IngredientChange {
  name: string;
  defaultQuantity: number;
  quantity: number;
}

export function formatIngredientChanges(ingredients: IngredientChange[]) {
  const removed = ingredients
    .filter((ingredient) => ingredient.quantity === 0)
    .map((ingredient) => ingredient.name);

  const reduced = ingredients
    .filter((ingredient) => ingredient.quantity > 0)
    .map(
      (ingredient) =>
        `${ingredient.name} (${ingredient.quantity} de ${ingredient.defaultQuantity})`,
    );

  return [
    ...(removed.length > 0 ? [`Sem: ${removed.join(", ")}`] : []),
    ...(reduced.length > 0 ? [`Menos: ${reduced.join(", ")}`] : []),
  ];
}
