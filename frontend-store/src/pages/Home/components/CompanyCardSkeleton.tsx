export default function CompanyCardSkeleton() {
  return (
    <div className="rounded-card border-divider bg-paper shadow-card flex w-full animate-pulse items-center gap-4 border p-4">
      <div className="size-16 shrink-0 rounded-full bg-stone-200" />
      <div className="flex flex-1 flex-col gap-2">
        <div className="h-4 w-3/4 rounded-full bg-stone-200" />
        <div className="h-3 w-1/3 rounded-full bg-stone-200" />
      </div>
    </div>
  );
}
