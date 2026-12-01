interface SelectionRule {
  minSelections: number;
  maxSelections: number;
}

export function formatSelectionRule({
  minSelections,
  maxSelections,
}: SelectionRule) {
  if (minSelections === 0) return `Opcional · até ${maxSelections}`;
  if (minSelections === maxSelections)
    return `Obrigatório · escolher ${minSelections}`;
  return `Obrigatório · de ${minSelections} a ${maxSelections}`;
}
