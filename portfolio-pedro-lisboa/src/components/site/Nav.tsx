import { Link } from "@tanstack/react-router";

const links = [
  { label: "Sobre", hash: "sobre" },
  { label: "Habilidades", hash: "habilidades" },
  { label: "Projetos", hash: "projetos" },
  { label: "Experiência", hash: "experiencia" },
  { label: "Contato", hash: "contato" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" className="font-display text-base font-bold tracking-tight">
          Pedro <span className="text-gradient">Lisboa</span>
        </Link>
        <ul className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          {links.map((l) => (
            <li key={l.hash}>
              <Link
                to="/"
                hash={l.hash}
                className="transition-colors hover:text-foreground"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          to="/"
          hash="contato"
          className="rounded-full border border-primary/50 px-4 py-1.5 text-xs font-medium text-foreground transition-all hover:bg-primary/20"
        >
          Contato
        </Link>
      </nav>
    </header>
  );
}
