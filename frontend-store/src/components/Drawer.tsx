import clsx from "clsx";

interface DrawerProps {
  isOpen: boolean;
  onChange: (isOpen: boolean) => void;
  children: React.ReactNode;
}

export default function Drawer({ isOpen, onChange, children }: DrawerProps) {
  return (
    <div aria-hidden={!isOpen}>
      <div
        className={clsx(
          "bg-bean/40 fixed inset-0 z-40 backdrop-blur-[2px] transition-opacity duration-300",
          isOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
        onClick={() => onChange(false)}
      />

      <div
        role="dialog"
        aria-modal="true"
        className={clsx(
          "fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[85%] min-h-64 w-full max-w-md flex-col",
          "bg-paper rounded-t-3xl shadow-[0_-8px_32px_rgba(74,44,29,0.18)]",
          "transition-transform duration-300 ease-out",
          isOpen ? "translate-y-0" : "translate-y-full",
        )}
      >
        <button
          type="button"
          aria-label="Fechar"
          className="flex items-center justify-center pt-3 pb-2"
          onClick={() => onChange(false)}
        >
          <span className="bg-muted-strong h-1.5 w-10 rounded-full" />
        </button>

        <div className="scrollbar-hide flex-1 overflow-auto">{children}</div>
      </div>
    </div>
  );
}
