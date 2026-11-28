import clsx from "clsx";

interface HomeHighlightProps {
  icon: React.ReactNode;
  label: string;
  tone: "primary" | "secondary" | "accent";
}

const toneStyles: Record<HomeHighlightProps["tone"], string> = {
  primary: "bg-primary/10 text-primary-dark",
  secondary: "bg-secondary/10 text-secondary-dark",
  accent: "bg-accent/25 text-accent-dark",
};

export default function HomeHighlight({
  icon,
  label,
  tone,
}: HomeHighlightProps) {
  return (
    <span
      className={clsx(
        "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold",
        toneStyles[tone],
      )}
    >
      {icon}
      {label}
    </span>
  );
}
