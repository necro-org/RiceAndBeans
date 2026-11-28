import clsx from "clsx";

interface LogoProps {
  size?: "sm" | "md";
  className?: string;
}

export default function Logo({ size = "md", className }: LogoProps) {
  return (
    <span className={clsx("flex items-center gap-2", className)}>
      <img
        src="/rice-and-beans-mark.svg"
        alt=""
        aria-hidden
        className={size === "md" ? "size-10" : "size-7"}
      />
      <span
        className={clsx(
          "font-display text-text-primary font-extrabold tracking-tight whitespace-nowrap",
          size === "md" ? "text-xl" : "text-base",
        )}
      >
        Rice<span className="text-primary">&</span>Beans
      </span>
    </span>
  );
}
