import clsx from "clsx";

interface StoreLayoutNavButtonProps {
  icon: React.ReactNode;
  label: string;
  selected?: boolean;
  badge?: number;
  onClick: () => void;
}

export default function StoreLayoutNavButton({
  icon,
  label,
  selected = false,
  badge = 0,
  onClick,
}: StoreLayoutNavButtonProps) {
  return (
    <button
      type="button"
      aria-current={selected ? "page" : undefined}
      onClick={onClick}
      className={clsx(
        "flex min-w-16 flex-col items-center justify-center gap-0.5 text-center transition",
        selected
          ? "text-primary"
          : "text-text-secondary hover:text-text-primary",
      )}
    >
      <span
        className={clsx(
          "relative flex h-8 w-14 items-center justify-center rounded-full transition",
          selected && "bg-primary/10",
        )}
      >
        {icon}
        {badge > 0 && (
          <span className="bg-primary ring-paper absolute -top-0.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white tabular-nums ring-2">
            {badge > 99 ? "99+" : badge}
          </span>
        )}
      </span>
      <span
        className={clsx("text-[11px]", selected ? "font-bold" : "font-medium")}
      >
        {label}
      </span>
    </button>
  );
}
