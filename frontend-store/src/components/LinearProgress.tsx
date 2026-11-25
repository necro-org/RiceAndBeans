import clsx from "clsx";

interface LinearProgressProps {
  active?: boolean;
  variant?: "light" | "dark";
}

export default function LinearProgress({
  active = true,
  variant = "light",
}: LinearProgressProps) {
  return (
    <div
      role="progressbar"
      aria-hidden={!active}
      className={clsx(
        "h-0.5 w-full overflow-hidden transition-opacity duration-300",
        active ? "opacity-100" : "opacity-0",
        variant === "light" ? "bg-primary/10" : "bg-white/10",
      )}
    >
      <div
        className={clsx(
          "animate-progress h-full w-full origin-left",
          variant === "light" ? "bg-primary" : "bg-white/80",
        )}
      />
    </div>
  );
}
