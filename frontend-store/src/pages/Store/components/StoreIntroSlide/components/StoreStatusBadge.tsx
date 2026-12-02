interface StoreStatusBadgeProps {
  isOpen: boolean;
}

export default function StoreStatusBadge({ isOpen }: StoreStatusBadgeProps) {
  return (
    <span
      className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold ring-1 ${
        isOpen
          ? "bg-secondary/10 text-secondary-dark ring-secondary/30"
          : "bg-primary/10 text-primary-dark ring-primary/30"
      }`}
    >
      <span
        className={`size-2 rounded-full ${isOpen ? "bg-secondary" : "bg-primary"}`}
      />
      {isOpen ? "Aberto agora" : "Fechado no momento"}
    </span>
  );
}
