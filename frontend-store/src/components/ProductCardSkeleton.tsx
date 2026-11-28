export default function ProductCardSkeleton() {
  return (
    <div className="rounded-card bg-paper shadow-card flex animate-pulse flex-col overflow-hidden">
      <div className="bg-muted-strong aspect-square w-full" />
      <div className="flex flex-col gap-2 p-3">
        <div className="bg-muted-strong h-3 w-4/5 rounded-full" />
        <div className="bg-muted-strong h-4 w-1/3 rounded-full" />
      </div>
    </div>
  );
}
