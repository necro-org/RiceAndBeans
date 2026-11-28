export default function FeedSkeleton() {
  return (
    <section className="flex h-full w-full animate-pulse snap-start snap-always flex-col gap-4 px-3 pt-3 pb-4">
      <div className="bg-muted-strong min-h-0 flex-1 rounded-[28px]" />
      <div className="flex flex-col gap-3 px-2">
        <div className="bg-muted-strong h-7 w-2/3 rounded-lg" />
        <div className="flex flex-col gap-1.5">
          <div className="bg-muted h-3 w-full rounded-full" />
          <div className="bg-muted h-3 w-4/5 rounded-full" />
        </div>
        <div className="flex items-center justify-between">
          <div className="bg-muted-strong h-9 w-28 rounded-lg" />
          <div className="bg-muted-strong h-13 w-36 rounded-full" />
        </div>
      </div>
    </section>
  );
}
