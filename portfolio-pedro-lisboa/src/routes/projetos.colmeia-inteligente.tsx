import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
const colmeiaPhoto = { url: "/images/colmeia-inteligente.jpg" };
import { Chip, Flow, PhotoSlot } from "@/components/site/Bits";

export const Route = createFileRoute("/projetos/colmeia-inteligente")({
  head: () => ({
    meta: [
      { title: "Colmeia Inteligente — Projeto de Pedro Lisboa" },
      {
        name: "description",
        content:
          "Colmeia Inteligente: monitoramento de temperatura, umidade e movimentação das abelhas com sensores.",
      },
      { property: "og:title", content: "Colmeia Inteligente — Projeto de Pedro Lisboa" },
      {
        property: "og:description",
        content: "IoT aplicado ao cuidado com as colmeias.",
      },
    ],
  }),
  component: Page,
});

const cards = [
  { title: "Temperatura", text: "Monitoramento das condições térmicas." },
  { title: "Umidade", text: "Acompanhamento da umidade do ambiente." },
  { title: "Entrada", text: "Monitoramento da movimentação das abelhas." },
];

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
          IoT & Sustentabilidade
        </p>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Colmeia Inteligente</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Tecnologia para entender e cuidar melhor das colmeias.
        </p>

        <figure className="mt-10 overflow-hidden rounded-2xl border border-border bg-secondary/30">
          <img
            src={colmeiaPhoto.url}
            alt="Colmeia Inteligente: caixa de madeira com módulo inteligente acoplado"
            className="h-auto w-full object-contain"
          />
        </figure>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <section className="surface p-7">
            <h2 className="text-lg font-semibold">O problema</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              "É difícil acompanhar continuamente as condições internas de uma colmeia sem
              interferir no ambiente das abelhas."
            </p>
          </section>
          <section className="surface p-7">
            <h2 className="text-lg font-semibold">A solução</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              "Uma colmeia equipada com sensores capazes de monitorar temperatura, umidade e a
              entrada e movimentação das abelhas."
            </p>
          </section>
        </div>

        <section className="mt-12">
          <h2 className="text-lg font-semibold">Monitoramento</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {cards.map((c) => (
              <div key={c.title} className="surface p-6">
                <h3 className="font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-semibold">Fluxo</h2>
          <div className="mt-5">
            <Flow steps={["Sensores", "Microcontrolador", "Processamento", "Monitoramento"]} />
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-semibold">Destaques</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Sensores", "Monitoramento", "Abelhas"].map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-semibold">Imagens e diagramas</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <PhotoSlot label="Espaço para foto da colmeia" />
            <PhotoSlot label="Espaço para diagrama do sistema" />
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
