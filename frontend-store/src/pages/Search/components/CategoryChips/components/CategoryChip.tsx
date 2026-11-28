import clsx from "clsx";

interface CategoryChipProps {
  label: string;
  count: number;
  isSelected: boolean;
  onClick: () => void;
}

export default function CategoryChip({
  label,
  count,
  isSelected,
  onClick,
}: CategoryChipProps) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onClick}
      className={clsx(
        "flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition",
        isSelected
          ? "bg-primary text-white shadow-[0_4px_14px_rgba(212,68,30,0.3)]"
          : "bg-paper text-text-primary ring-divider hover:ring-primary/30 ring-1",
      )}
    >
      {label}
      <span
        className={clsx(
          "rounded-full px-1.5 text-[11px] tabular-nums",
          isSelected ? "bg-white/20" : "bg-muted text-text-secondary",
        )}
      >
        {count}
      </span>
    </button>
  );
}
