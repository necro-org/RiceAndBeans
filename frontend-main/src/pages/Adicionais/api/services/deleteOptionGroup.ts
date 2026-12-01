import api from "@libs/api";

export async function deleteOptionGroup(optionGroupId: string) {
  await api.delete("/option-groups/remove", { data: { optionGroupId } });
}
