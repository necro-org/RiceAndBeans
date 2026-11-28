import Container from "@components/Container";
import Logo from "@components/Logo";

export default function Footer() {
  return (
    <footer className="border-divider bg-paper border-t">
      <Container className="flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
        <Logo size="sm" />
        <span className="text-text-secondary text-sm">
          © {new Date().getFullYear()} Rice&Beans™. Todos os direitos
          reservados.
        </span>
      </Container>
    </footer>
  );
}
