export default function ProductCardSkeleton() {
  return (
    <div className="rounded-card border-divider bg-paper shadow-card flex animate-pulse flex-col overflow-hidden border">
      <div className="aspect-[4/5] w-full bg-stone-200" />
      <div className="flex flex-col gap-2 p-3">
        <div className="h-3 w-4/5 rounded-full bg-stone-200" />
        <div className="h-4 w-1/3 rounded-full bg-stone-200" />
      </div>
    </div>
  );
}
