export default function CompanyCardSkeleton() {
  return (
    <div className="rounded-card bg-paper shadow-card flex w-full animate-pulse items-center gap-4 p-4">
      <div className="bg-muted-strong size-16 shrink-0 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <div className="bg-muted-strong h-4 w-3/4 rounded-full" />
        <div className="bg-muted h-3 w-1/3 rounded-full" />
      </div>
      <div className="bg-muted size-10 shrink-0 rounded-full" />
    </div>
  );
}
