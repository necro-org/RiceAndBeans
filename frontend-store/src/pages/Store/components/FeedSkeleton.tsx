export default function FeedSkeleton() {
  return (
    <section className="bg-feed relative flex h-full w-full snap-start snap-always items-center justify-center">
      <div className="size-24 animate-pulse rounded-full bg-white/10" />

      <div className="bg-feed-overlay absolute inset-0" />

      <div className="absolute inset-x-0 bottom-0 p-4 pb-5">
        <div className="flex animate-pulse items-end justify-between gap-4">
          <div className="flex flex-1 flex-col gap-3">
            <div className="h-6 w-24 rounded-full bg-white/15" />
            <div className="h-6 w-2/3 rounded-lg bg-white/15" />
            <div className="h-8 w-28 rounded-lg bg-white/15" />
            <div className="flex flex-col gap-1.5">
              <div className="h-3 w-full rounded-full bg-white/10" />
              <div className="h-3 w-4/5 rounded-full bg-white/10" />
            </div>
          </div>
          <div className="size-12 shrink-0 rounded-full bg-white/15" />
        </div>
      </div>
    </section>
  );
}
