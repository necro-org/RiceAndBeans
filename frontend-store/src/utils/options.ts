interface SelectedOption {
  groupName: string;
  optionName: string;
  quantity: number;
}

interface SelectionRule {
  minSelections: number;
  maxSelections: number;
}

export function formatSelectedOptions(options: SelectedOption[]) {
  const groups = new Map<string, string[]>();

  for (const option of options) {
    const label =
      option.quantity > 1
        ? `${option.quantity}x ${option.optionName}`
        : option.optionName;
    groups.set(option.groupName, [
      ...(groups.get(option.groupName) ?? []),
      label,
    ]);
  }

  return [...groups].map(
    ([groupName, labels]) => `${groupName}: ${labels.join(", ")}`,
  );
}

export function formatSelectionHint({
  minSelections,
  maxSelections,
}: SelectionRule) {
  if (minSelections === maxSelections) return `Escolha ${minSelections}`;
  if (minSelections === 0) return `Escolha até ${maxSelections}`;
  return `Escolha de ${minSelections} a ${maxSelections}`;
}
