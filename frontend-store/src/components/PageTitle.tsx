interface PageTitleProps {
  children: React.ReactNode;
}

export default function PageTitle({ children }: PageTitleProps) {
  return (
    <h1 className="font-display text-text-primary text-xl font-extrabold tracking-tight">
      {children}
    </h1>
  );
}
