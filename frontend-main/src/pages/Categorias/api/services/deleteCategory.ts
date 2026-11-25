import api from "@libs/api";

export async function deleteCategory(categoryId: string) {
  await api.delete("/categories/remove", { data: { categoryId } });
}
