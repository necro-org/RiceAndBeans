export function formatTableName(name: string) {
  return /^mesa(\s|$)/i.test(name.trim()) ? name : `Mesa ${name}`;
}
