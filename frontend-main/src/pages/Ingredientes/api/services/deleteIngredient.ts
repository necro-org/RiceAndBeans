import api from "@libs/api";

export async function deleteIngredient(ingredientId: string) {
  await api.delete("/ingredients/remove", { data: { ingredientId } });
}
