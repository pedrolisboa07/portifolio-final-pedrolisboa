import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Chip, Flow } from "@/components/site/Bits";
const centralPhoto = { url: "/images/central-atendimento-ceuma.jpg" };

export const Route = createFileRoute("/projetos/central-de-atendimento")({
  head: () => ({
    meta: [
      { title: "Central de Atendimento Acadêmico CEUMA — Pedro Lisboa" },
      {
        name: "description",
        content:
          "Plataforma centralizada para organizar demandas e orientar estudantes da Universidade CEUMA sobre os setores de atendimento.",
      },
      { property: "og:title", content: "Central de Atendimento Acadêmico CEUMA — Pedro Lisboa" },
      {
        property: "og:description",
        content: "Atendimento acadêmico mais organizado, acessível e eficiente.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main className="mx-auto max-w-5xl px-5 pb-20 pt-28">
        <Link to="/" hash="projetos" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          ← Voltar para projetos
        </Link>
        <p className="mt-8 text-xs uppercase tracking-[0.28em] text-primary">
          Análise de Processos & Solução Digital
        </p>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Central de Atendimento Acadêmico – CEUMA</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Projeto desenvolvido a partir da análise dos processos de atendimento acadêmico da
          Universidade CEUMA, com o objetivo de identificar dificuldades enfrentadas pelos estudantes
          e propor melhorias na organização e no direcionamento das solicitações.
        </p>

        <figure className="mt-10 overflow-hidden rounded-2xl border border-border bg-secondary/30">
          <img
            src={centralPhoto.url}
            alt="Telas da plataforma Central de Atendimento Acadêmico do CEUMA"
            className="h-auto w-full object-contain"
          />
        </figure>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <section className="surface p-7">
            <h2 className="text-lg font-semibold">A proposta</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Uma plataforma centralizada para facilitar o acesso às informações, organizar as
              demandas e orientar os alunos sobre os setores responsáveis por cada tipo de
              atendimento, reduzindo dúvidas, deslocamentos desnecessários e encaminhamentos
              incorretos.
            </p>
          </section>
          <section className="surface p-7">
            <h2 className="text-lg font-semibold">Impacto</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Melhorar a comunicação entre estudantes e setores acadêmicos, tornando o atendimento
              mais organizado, acessível e eficiente.
            </p>
          </section>
        </div>

        <section className="mt-12">
          <h2 className="text-lg font-semibold">Etapas</h2>
          <div className="mt-5">
            <Flow
              steps={[
                "Análise de processos",
                "Identificação de problemas",
                "Levantamento de requisitos",
                "Solução digital",
              ]}
            />
          </div>
          <p className="mt-5 max-w-3xl text-sm text-muted-foreground">
            A iniciativa aplica conhecimentos de tecnologia e engenharia na resolução de problemas
            reais do ambiente universitário.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-semibold">Destaques</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Processos", "Requisitos", "Solução digital", "CEUMA"].map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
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
