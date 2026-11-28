import type { ProductCategoryGroup } from "@pages/Store/types/ProductCategoryGroup";

import CategoryChip from "./components/CategoryChip";

interface CategoryChipsProps {
  groups: ProductCategoryGroup[];
  selected: string;
  onChange: (category: string) => void;
}

export default function CategoryChips({
  groups,
  selected,
  onChange,
}: CategoryChipsProps) {
  const total = groups.reduce((sum, group) => sum + group.products.length, 0);

  return (
    <div className="scrollbar-hide flex gap-2 overflow-x-auto px-4 py-3">
      <CategoryChip
        label="Todas"
        count={total}
        isSelected={!selected}
        onClick={() => onChange("")}
      />
      {groups.map((group) => (
        <CategoryChip
          key={group.category}
          label={group.category}
          count={group.products.length}
          isSelected={group.category === selected}
          onClick={() =>
            onChange(group.category === selected ? "" : group.category)
          }
        />
      ))}
    </div>
  );
}
