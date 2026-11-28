interface ProfileHeroProps {
  name: string;
}

function getInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.[0] ?? "";
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return `${first}${last}`.toUpperCase();
}

export default function ProfileHero({ name }: ProfileHeroProps) {
  return (
    <section className="bg-brand-glow flex flex-col items-center gap-3 px-4 pt-8 pb-4 text-center">
      <span className="font-display bg-accent text-bean ring-paper flex size-20 items-center justify-center rounded-full text-2xl font-extrabold shadow-[0_8px_24px_rgba(154,106,12,0.25)] ring-4">
        {getInitials(name)}
      </span>
      <div className="flex flex-col">
        <span className="font-display text-text-primary text-xl font-extrabold tracking-tight">
          {name}
        </span>
        <span className="text-text-secondary text-sm">
          Seus dados ficam salvos só nesta loja
        </span>
      </div>
    </section>
  );
}
