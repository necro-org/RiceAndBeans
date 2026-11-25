import clsx from "clsx";

interface StoreLayoutNavButtonProps {
  icon: React.ReactNode;
  label: string;
  selected?: boolean;
}

export default function StoreLayoutNavButton({
  icon,
  label,
  selected = false,
}: StoreLayoutNavButtonProps) {
  return (
    <button
      type="button"
      aria-current={selected ? "page" : undefined}
      className={clsx(
        "flex min-w-16 flex-col items-center justify-center gap-1 text-center transition",
        selected ? "text-white" : "text-white/50 hover:text-white/80",
      )}
    >
      {icon}
      <span
        className={clsx(
          "text-[11px]",
          selected ? "font-semibold" : "font-medium",
        )}
      >
        {label}
      </span>
      <span
        className={clsx(
          "bg-primary-light size-1 rounded-full",
          selected ? "opacity-100" : "opacity-0",
        )}
      />
    </button>
  );
}
