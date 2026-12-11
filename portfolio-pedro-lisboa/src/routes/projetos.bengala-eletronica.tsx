import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Chip, Flow, PhotoSlot } from "@/components/site/Bits";
const bengalaPhoto = { url: "/images/bengala-eletronica.jpg" };

export const Route = createFileRoute("/projetos/bengala-eletronica")({
  head: () => ({
    meta: [
      { title: "Bengala Eletrônica — Projeto de Pedro Lisboa" },
      {
        name: "description",
        content:
          "Bengala Eletrônica: sensores identificam obstáculos e a vibração alerta o usuário, tornando a locomoção mais segura.",
      },
      { property: "og:title", content: "Bengala Eletrônica — Projeto de Pedro Lisboa" },
      {
        property: "og:description",
        content: "Tecnologia assistiva com sensores e alerta por vibração.",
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
          Robótica & Acessibilidade
        </p>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Bengala Eletrônica</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Tecnologia para tornar a locomoção mais segura e independente.
        </p>

        <figure className="mt-10 overflow-hidden rounded-2xl bg-secondary/30 border border-border">
          <img
            src={bengalaPhoto.url}
            alt="Equipe apresentando a Bengala Eletrônica em uma feira de ciências"
            className="h-auto w-full object-contain"
            loading="lazy"
          />
        </figure>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <section className="surface p-7">
            <h2 className="text-lg font-semibold">O problema</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              "Pessoas cegas podem encontrar obstáculos durante a locomoção que não são facilmente
              identificados pela bengala convencional."
            </p>
          </section>
          <section className="surface p-7">
            <h2 className="text-lg font-semibold">A solução</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              "A Bengala Eletrônica utiliza sensores para identificar obstáculos e um sistema de
              vibração para alertar o usuário sobre a presença deles."
            </p>
          </section>
        </div>

        <section className="mt-12">
          <h2 className="text-lg font-semibold">Como funciona</h2>
          <div className="mt-5">
            <Flow
              steps={[
                "Sensor",
                "Processamento",
                "Identificação do obstáculo",
                "Vibração",
                "Alerta ao usuário",
              ]}
            />
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-semibold">Tecnologias</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Arduino", "Sensor ultrassônico", "Buzzer", "Motor de vibração", "Eletrônica"].map(
              (t) => (
                <Chip key={t}>{t}</Chip>
              ),
            )}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-semibold">Impacto</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["Acessibilidade", "Tecnologia assistiva", "Autonomia", "Segurança"].map((i) => (
              <div key={i} className="surface px-5 py-6 text-sm">
                {i}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-semibold">Na mídia</h2>
          <a
            href="https://globoplay.globo.com/v/11952526/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block surface p-6 transition-colors hover:border-primary/60"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-primary">Globoplay</p>
            <h3 className="mt-2 text-base font-semibold">
              Estudante do IEMA projeta bengala para deficientes visuais e auditivos
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Reportagem mostra como a bengala utiliza sensores para detectar obstáculos.
            </p>
            <span className="mt-4 inline-flex items-center text-sm font-medium text-primary">
              Assistir reportagem →
            </span>
          </a>
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-semibold">Registros do desenvolvimento</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <PhotoSlot label="Espaço para foto do desenvolvimento" />
            <PhotoSlot label="Espaço para foto do protótipo" />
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
