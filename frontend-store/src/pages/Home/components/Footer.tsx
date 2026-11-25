import Container from "@components/Container";

export default function Footer() {
  return (
    <footer className="border-divider bg-paper border-t">
      <Container className="flex flex-col items-center justify-between gap-2 py-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <img
            src="/rice-and-beans-logo.svg"
            className="h-6"
            alt="Logo Rice&Beans"
          />
          <span className="text-text-primary text-sm font-semibold">
            Rice&Beans
          </span>
        </div>
        <span className="text-text-secondary text-sm">
          © {new Date().getFullYear()} Rice&Beans™. Todos os direitos
          reservados.
        </span>
      </Container>
    </footer>
  );
}
