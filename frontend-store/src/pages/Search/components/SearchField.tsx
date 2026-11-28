import { useRef } from "react";
import { CircleX, Search } from "lucide-react";

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchField({ value, onChange }: SearchFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className="bg-muted focus-within:bg-paper focus-within:border-primary focus-within:ring-primary/15 relative flex h-11 items-center rounded-full border border-transparent transition focus-within:ring-4">
      <Search className="text-text-secondary pointer-events-none absolute left-3.5 size-[18px]" />
      <input
        ref={inputRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type="search"
        enterKeyHint="search"
        className="text-text-primary placeholder:text-text-secondary h-full w-full rounded-full bg-transparent pr-10 pl-10 text-sm font-medium focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        placeholder="Buscar pratos, bebidas..."
        autoFocus
      />
      {value && (
        <button
          type="button"
          aria-label="Limpar busca"
          onClick={() => {
            onChange("");
            inputRef.current?.focus();
          }}
          className="text-text-secondary hover:text-text-primary absolute right-3 flex items-center transition"
        >
          <CircleX className="size-[18px]" />
        </button>
      )}
    </div>
  );
}
