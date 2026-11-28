import clsx from "clsx";

interface LinearProgressProps {
  active?: boolean;
}

export default function LinearProgress({ active = true }: LinearProgressProps) {
  return (
    <div
      role="progressbar"
      aria-hidden={!active}
      className={clsx(
        "bg-primary/10 h-0.5 w-full overflow-hidden transition-opacity duration-300",
        active ? "opacity-100" : "opacity-0",
      )}
    >
      <div className="animate-progress bg-primary h-full w-full origin-left" />
    </div>
  );
}
