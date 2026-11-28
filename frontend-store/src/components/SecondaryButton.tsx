interface SecondaryButtonProps {
  onClick: () => void;
  children: React.ReactNode;
}

export default function SecondaryButton({
  onClick,
  children,
}: SecondaryButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-primary/10 text-primary hover:bg-primary/15 rounded-full px-5 py-2.5 text-sm font-semibold transition"
    >
      {children}
    </button>
  );
}
