interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export default function EmptyState({
  icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="mt-12 flex flex-col items-center gap-5 p-8 text-center">
      <span className="bg-accent/20 text-primary ring-accent/10 flex size-20 items-center justify-center rounded-full ring-8">
        {icon}
      </span>
      <div className="flex flex-col gap-1.5">
        <h2 className="font-display text-text-primary text-xl font-extrabold tracking-tight">
          {title}
        </h2>
        <p className="text-text-secondary text-sm">{description}</p>
      </div>
      {action}
    </div>
  );
}
