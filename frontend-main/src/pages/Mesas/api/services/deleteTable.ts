import api from "@libs/api";

export async function deleteTable(tableId: string) {
  await api.delete("/tables/remove", { data: { tableId } });
}
