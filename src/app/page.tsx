import { ThemeToggle } from "@/components/theme/ThemeToggle";

// Conteúdo provisório para conferir a base. Será substituído pelas seções.
export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-265 flex-col items-start justify-center gap-4 px-5.5">
      <ThemeToggle />
      <h1 className="text-5xl tracking-tight">Júlia Tavares</h1>
      <p className="text-muted">Transformo ideias em aplicações web, da interface ao banco de dados.</p>
    </main>
  );
}
