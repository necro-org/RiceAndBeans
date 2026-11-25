export default function EmptySearch() {
  return (
    <div className="mt-10 flex flex-col items-center gap-4 p-8">
      <img
        src="/searching.svg"
        className="size-48"
        loading="lazy"
        alt="Ilustração de procura"
      />
      <div className="flex flex-col items-center justify-center gap-1 text-center">
        <h2 className="text-text-primary text-lg font-bold tracking-tight">
          Qual o pedido de hoje?
        </h2>
        <p className="text-text-secondary text-sm">
          Digite alguma palavra relacionada ao produto que você procura
        </p>
      </div>
    </div>
  );
}
