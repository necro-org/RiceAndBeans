import { ChevronDown, Store } from "lucide-react";

interface StoreIntroSlideProps {
  name: string;
  description?: string | null;
  urlImage?: string | null;
  productsCount: number;
}

export default function StoreIntroSlide({
  name,
  description,
  urlImage,
  productsCount,
}: StoreIntroSlideProps) {
  return (
    <section className="relative flex h-full w-full snap-start snap-always flex-col items-center justify-center overflow-hidden px-8 text-center text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(220,38,38,0.35),transparent_55%),radial-gradient(circle_at_80%_90%,rgba(180,83,9,0.25),transparent_45%)]" />

      <div className="relative flex flex-col items-center gap-4">
        {urlImage ? (
          <img
            src={urlImage}
            alt={name}
            loading="lazy"
            className="size-24 rounded-full bg-white/10 object-cover ring-2 ring-white/20 ring-offset-4 ring-offset-transparent"
          />
        ) : (
          <div className="flex size-24 items-center justify-center rounded-full bg-white/10 ring-2 ring-white/20">
            <Store className="size-10 text-white/70" />
          </div>
        )}

        <div className="flex flex-col gap-2">
          <h1
            title={name}
            className="line-clamp-2 text-2xl font-extrabold tracking-tight"
          >
            {name}
          </h1>
          {description && (
            <p className="line-clamp-4 text-sm leading-relaxed text-white/70">
              {description}
            </p>
          )}
        </div>
      </div>

      {productsCount > 0 && (
        <div className="absolute bottom-8 flex flex-col items-center gap-1 text-xs font-medium text-white/60">
          <span>Deslize para ver o cardápio</span>
          <ChevronDown className="size-5 animate-bounce" />
        </div>
      )}
    </section>
  );
}
