import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Chip, Flow, PhotoSlot } from "@/components/site/Bits";
const composteiraPhoto = { url: "/images/composteira-expoema-2023.webp" };

export const Route = createFileRoute("/projetos/composteira-automatizada")({
  head: () => ({
    meta: [
      { title: "Composteira Automatizada — Projeto de Pedro Lisboa" },
      {
        name: "description",
        content:
          "Composteira Automatizada: sistema que monitora e ajuda a manter a temperatura ideal para a compostagem.",
      },
      { property: "og:title", content: "Composteira Automatizada — Projeto de Pedro Lisboa" },
      {
        property: "og:description",
        content: "Automação aplicada à sustentabilidade.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main className="mx-auto max-w-5xl px-5 pb-20 pt-28">
        <Link
          to="/"
          hash="projetos"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          ← Voltar para projetos
        </Link>
        <p className="mt-8 text-xs uppercase tracking-[0.28em] text-primary">
          Automação & Sustentabilidade
        </p>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Composteira Automatizada</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Automação aplicada à sustentabilidade.
        </p>

        <figure className="mt-10 overflow-hidden rounded-2xl bg-secondary/30 border border-border">
          <img
            src={composteiraPhoto.url}
            alt="Equipe do IEMA Tamancão apresentando a Composteira Automatizada na Expoema 2023"
            className="h-auto w-full object-contain"
            loading="lazy"
          />
        </figure>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <section className="surface p-7">
            <h2 className="text-lg font-semibold">O problema</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              "O processo de compostagem depende de condições adequadas para que os microrganismos
              responsáveis pela decomposição atuem de maneira eficiente."
            </p>
          </section>
          <section className="surface p-7">
            <h2 className="text-lg font-semibold">A solução</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              "Um sistema automatizado monitora as condições da composteira e auxilia na manutenção
              de uma temperatura adequada."
            </p>
          </section>
        </div>

        <section className="mt-12">
          <h2 className="text-lg font-semibold">Como funciona</h2>
          <div className="mt-5">
            <Flow
              steps={["Sensores", "Arduino", "Monitoramento", "Controle da temperatura"]}
            />
          </div>
        </section>

        <section className="mt-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["Temperatura", "Umidade", "Monitoramento", "Automação"].map((c) => (
              <div key={c} className="surface px-5 py-6 text-sm">
                {c}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-semibold">Destaques</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Sensores", "Temperatura", "Automação"].map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-semibold">Fotos do protótipo</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <PhotoSlot label="Espaço para foto do protótipo" />
            <PhotoSlot label="Espaço para foto do sistema em funcionamento" />
          </div>
        </section>

        <Link
          to="/"
          hash="projetos"
          className="mt-12 inline-flex rounded-full border border-border px-5 py-2 text-sm transition-colors hover:border-primary/60 hover:bg-primary/15"
        >
          ← Voltar para projetos
        </Link>
      </main>
      <Footer />
    </div>
  );
}
