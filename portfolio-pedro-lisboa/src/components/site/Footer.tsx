import { Link } from "@tanstack/react-router";

const links = [
  { label: "Sobre", hash: "sobre" },
  { label: "Habilidades", hash: "habilidades" },
  { label: "Projetos", hash: "projetos" },
  { label: "Experiência", hash: "experiencia" },
  { label: "Contato", hash: "contato" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/70 px-5 py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-lg font-bold">Pedro Lisboa</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Engenharia da Computação • Tecnologia • Robótica
            </p>
            <p className="mt-3 text-sm text-muted-foreground">@pl.lisboaa · github.com/pedrolisboa07</p>
          </div>
          <ul className="flex flex-wrap gap-5 text-sm text-muted-foreground">
            {links.map((l) => (
              <li key={l.hash}>
                <Link to="/" hash={l.hash} className="transition-colors hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2 border-t border-border/70 pt-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p className="italic">"Molduras boas não salvam quadros ruins."</p>
          <p>© 2026 Pedro Lisboa</p>
        </div>
      </div>
    </footer>
  );
}
