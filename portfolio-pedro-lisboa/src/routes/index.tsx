import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Chip, PhotoSlot, SectionTitle } from "@/components/site/Bits";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pedro Lisboa — Portfólio de Tecnologia e Robótica" },
      {
        name: "description",
        content:
          "Estudante de Engenharia da Computação no CEUMA e técnico em Informática pelo IEMA. Projetos de robótica, IoT, automação e manutenção de computadores.",
      },
      { property: "og:title", content: "Pedro Lisboa — Portfólio de Tecnologia e Robótica" },
      {
        property: "og:description",
        content: "Programação, robótica, hardware e empreendedorismo — projetos que saíram do papel.",
      },
    ],
  }),
  component: Index,
});

const moves = [
  "Programação",
  "Robótica",
  "Computadores",
  "Design",
  "Inovação",
  "Empreendedorismo",
];

const skills = [
  {
    icon: "</>",
    title: "Programação",
    text: "HTML é uma das tecnologias de desenvolvimento que estou estudando atualmente.",
    items: ["HTML"],
  },
  {
    icon: "⚙",
    title: "Robótica",
    text: "Experiência prática com desenvolvimento de projetos envolvendo:",
    items: ["Sensores", "Microcontroladores", "Automação", "Eletrônica", "Prototipação"],
  },
  {
    icon: "🖥",
    title: "Manutenção de computadores",
    text: "Conhecimentos e experiência prática com:",
    items: [
      "Manutenção de hardware",
      "Formatação",
      "Configuração de computadores",
      "Atualizações",
      "Diagnóstico de problemas",
    ],
  },
  {
    icon: "◇",
    title: "Design",
    text: "Interesse e conhecimentos relacionados à criação visual e ao design de interfaces.",
    items: ["Criação visual", "Interfaces"],
  },
  {
    icon: "↗",
    title: "Empreendedorismo",
    text: "Interesse em criar soluções tecnológicas e futuramente desenvolver um negócio próprio.",
    items: ["Soluções tecnológicas", "Negócio próprio"],
  },
];

const bengalaPhoto = { url: "/images/bengala-eletronica.jpg" };
const composteiraPhoto = { url: "/images/composteira-expoema-2023.webp" };
const colmeiaPhoto = { url: "/images/colmeia-inteligente.jpg" };
const centralPhoto = { url: "/images/central-atendimento-ceuma.jpg" };
const mundialPhoto = { url: "/images/roboworld-cup-fira-2024.jpg" };
const nacionalPhoto = { url: "/images/fira-nacional-juazeiro.jpg" };
const perfilPhoto = { url: "/images/foto-profissional-pedro.jpg" };
const certificadoUxUi = { url: "/images/certificado-ux-ui-usp.jpg" };
const certificadoJavaScript = { url: "/images/certificado-javascript-basics-uc-davis.jpg" };
const certificadoHtmlCssJs = { url: "/images/certificado-html-css-javascript-ibm.jpg" };
const certificadoPython = { url: "/images/certificado-python-basics-michigan.jpg" };
const certificadoDataPython = { url: "/images/certificado-data-collection-python-michigan.jpg" };
const certificadoTailwind = { url: "/images/certificado-tailwind-css-scrimba.jpg" };
const certificadoReact = { url: "/images/certificado-react-basics-meta.jpg" };

const certificates = [
  {
    title: "UX / UI: Fundamentos para o design de interface",
    issuer: "Universidade de São Paulo (USP)",
    photo: certificadoUxUi,
  },
  {
    title: "JavaScript Basics",
    issuer: "University of California, Davis",
    photo: certificadoJavaScript,
  },
  {
    title: "Introduction to HTML, CSS, & JavaScript",
    issuer: "IBM",
    photo: certificadoHtmlCssJs,
  },
  {
    title: "Python Basics",
    issuer: "University of Michigan",
    photo: certificadoPython,
  },
  {
    title: "Data Collection and Processing with Python",
    issuer: "University of Michigan",
    photo: certificadoDataPython,
  },
  {
    title: "Learn Tailwind CSS",
    issuer: "Scrimba",
    photo: certificadoTailwind,
  },
  {
    title: "React Basics",
    issuer: "Meta",
    photo: certificadoReact,
  },
];

const projects = [
  {
    name: "Bengala Eletrônica",
    category: "Robótica & Acessibilidade",
    desc: "Uma solução desenvolvida para auxiliar pessoas cegas na locomoção, utilizando sensores para identificar obstáculos e vibração para alertar o usuário.",
    highlight: "Sensores + Vibração + Acessibilidade",
    tech: ["Arduino", "Sensor ultrassônico", "Motor de vibração"],
    to: "/projetos/bengala-eletronica" as const,
    photoUrl: bengalaPhoto.url,
    photoAlt: "Equipe apresentando a Bengala Eletrônica em uma feira de ciências",
  },
  {
    name: "Colmeia Inteligente",
    category: "IoT & Sustentabilidade",
    desc: "Uma solução inteligente para monitoramento de colmeias, acompanhando condições importantes do ambiente das abelhas.",
    highlight: "Sensores + Monitoramento + Abelhas",
    tech: ["Sensores", "Microcontrolador", "Monitoramento"],
    to: "/projetos/colmeia-inteligente" as const,
    photoUrl: colmeiaPhoto.url,
    photoAlt: "Colmeia Inteligente: caixa de madeira com módulo inteligente acoplado",
  },
  {
    name: "Composteira Automatizada",
    category: "Automação & Sustentabilidade",
    desc: "Um sistema automatizado que monitora e ajuda a manter a temperatura adequada para favorecer a atuação dos microrganismos responsáveis pela compostagem.",
    highlight: "Sensores + Temperatura + Automação",
    tech: ["Arduino", "Sensores", "Automação"],
    to: "/projetos/composteira-automatizada" as const,
    photoUrl: composteiraPhoto.url,
    photoAlt: "Equipe do IEMA Tamancão apresentando a Composteira Automatizada na Expoema 2023",
  },
  {
    name: "Central de Atendimento Acadêmico – CEUMA",
    category: "Análise de Processos & Solução Digital",
    desc: "Plataforma centralizada para facilitar o acesso às informações, organizar as demandas e orientar os alunos sobre os setores responsáveis por cada tipo de atendimento.",
    highlight: "Processos + Requisitos + Solução digital",
    tech: ["Análise de processos", "Levantamento de requisitos", "Solução digital"],
    to: "/projetos/central-de-atendimento" as const,
    photoUrl: centralPhoto.url,
    photoAlt: "Telas da plataforma Central de Atendimento Acadêmico do CEUMA",
  },
];

function Index() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main className="pt-16">
        {/* HOME */}
        <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="text-sm text-primary">Olá, eu sou Pedro Lisboa.</p>
              <h1 className="mt-5 text-4xl font-bold leading-[1.1] sm:text-5xl">
                Estudante de Engenharia da Computação apaixonado por{" "}
                <span className="text-gradient">tecnologia, programação e robótica.</span>
              </h1>
              <p className="mt-5 max-w-xl text-muted-foreground">
                "Construo projetos que unem tecnologia, criatividade e resolução de problemas."
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/"
                  hash="projetos"
                  className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 hover:shadow-[var(--shadow-glow)]"
                >
                  Ver projetos →
                </Link>
                <Link
                  to="/"
                  hash="sobre"
                  className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-primary/60 hover:bg-secondary/60"
                >
                  Conheça minha trajetória →
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {["Programação", "Robótica", "Hardware", "Empreendedorismo"].map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-[var(--gradient-brand)] opacity-20 blur-2xl" />
              <div className="overflow-hidden rounded-2xl border border-border bg-secondary/30">
                <img
                  src={perfilPhoto.url}
                  alt="Pedro Lisboa, estudante de Engenharia da Computação e técnico em Informática"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                <span className="rounded-lg border border-border py-2">01 · Código</span>
                <span className="rounded-lg border border-border py-2">02 · Circuito</span>
                <span className="rounded-lg border border-border py-2">03 · Robô</span>
              </div>
            </div>
          </div>

          <div className="surface mt-20 px-8 py-10 text-center">
            <p className="font-display text-xl italic sm:text-2xl">
              "Molduras boas não salvam quadros ruins."
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.28em] text-muted-foreground">
              Pedro Lisboa
            </p>
          </div>
        </section>

        {/* SOBRE */}
        <section id="sobre" className="mx-auto max-w-6xl px-5 py-20">
          <SectionTitle
            eyebrow="Sobre mim"
            title="Tecnologia, criatividade e vontade de construir."
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="space-y-5 text-muted-foreground">
              <p>
                "Sou Pedro Lisboa, estudante do primeiro semestre de Engenharia da Computação no
                CEUMA. Sou técnico em Informática formado pelo IEMA, onde concluí o ensino médio
                técnico. Sempre tive interesse por tecnologia e gosto principalmente de entender como
                as coisas funcionam, construir soluções e transformar ideias em projetos."
              </p>
              <p>
                "Tenho interesse em programação, manutenção de computadores, robótica e design.
                Também tenho como objetivo empreender no futuro e construir meu próprio negócio na
                área de tecnologia."
              </p>
              <p>
                "Minha experiência com robótica me ensinou a trabalhar na prática, resolver
                problemas e transformar conceitos em protótipos funcionais."
              </p>
            </div>
            <div className="surface p-8">
              <h3 className="text-lg font-semibold">O que me move</h3>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {moves.map((m) => (
                  <div
                    key={m}
                    className="rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm transition-colors hover:border-primary/60"
                  >
                    {m}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="surface mt-6 p-8">
            <h3 className="text-lg font-semibold">Formação</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-secondary/40 p-5">
                <p className="text-xs text-primary">Em andamento</p>
                <h4 className="mt-2 text-base font-semibold">Engenharia da Computação</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Universidade CEUMA · 1º semestre
                </p>
              </div>
              <div className="rounded-xl border border-border bg-secondary/40 p-5">
                <p className="text-xs text-primary">Concluído</p>
                <h4 className="mt-2 text-base font-semibold">Ensino Médio Técnico</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  IEMA · Técnico em Informática
                </p>
              </div>
            </div>
          </div>

          <div id="certificados" className="surface mt-6 p-8">
            <h3 className="text-lg font-semibold">Certificados</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Cursos concluídos na Coursera para aprofundar conhecimentos em programação e design.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {certificates.map((certificate) => (
                <article
                  key={certificate.title}
                  className="flex flex-col overflow-hidden rounded-xl border border-border bg-secondary/40"
                >
                  <div className="overflow-hidden border-b border-border bg-secondary/30">
                    <img
                      src={certificate.photo.url}
                      alt={`Certificado Coursera de ${certificate.title}, emitido por ${certificate.issuer} para Pedro Lucas Alves Lisboa`}
                      className="h-auto w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs text-primary">Coursera · {certificate.issuer}</p>
                    <h4 className="mt-2 text-base font-semibold">{certificate.title}</h4>
                    <a
                      href={certificate.photo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex w-fit text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      Ver certificado ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HABILIDADES */}
        <section id="habilidades" className="mx-auto max-w-6xl px-5 py-20">
          <SectionTitle
            eyebrow="Habilidades"
            title="Tecnologias e áreas que fazem parte da minha trajetória."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <article key={s.title} className="surface p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/40 bg-primary/10 text-sm">
                  {s.icon}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((i) => (
                    <Chip key={i}>{i}</Chip>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJETOS */}
        <section id="projetos" className="mx-auto max-w-6xl px-5 py-20">
          <SectionTitle
            eyebrow="Projetos"
            title="Ideias que saíram do papel e ganharam forma."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.name} className="surface flex flex-col p-6">
                {p.photoUrl ? (
                  <div className="overflow-hidden rounded-2xl bg-secondary/30 border border-border">
                    <img
                      src={p.photoUrl}
                      alt={p.photoAlt}
                      className="h-auto w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <PhotoSlot label={p.photoAlt} ratio="aspect-[16/10]" />
                )}
                <p className="mt-5 text-xs uppercase tracking-[0.2em] text-primary">{p.category}</p>
                <h3 className="mt-2 text-xl font-semibold">{p.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                <p className="mt-4 rounded-xl border border-primary/30 bg-primary/10 px-4 py-2 text-sm">
                  {p.highlight}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
                <Link
                  to={p.to}
                  className="mt-6 inline-flex w-fit rounded-full border border-border px-5 py-2 text-sm transition-colors hover:border-primary/60 hover:bg-primary/15"
                >
                  Ver projeto →
                </Link>
              </article>
            ))}

          </div>
        </section>

        {/* EXPERIÊNCIA */}
        <section id="experiencia" className="mx-auto max-w-6xl px-5 py-20">
          <SectionTitle eyebrow="Trajetória" title="Experiência & Conquistas" />
          <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h3 className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                Experiência
              </h3>
              <div className="mt-5 border-l border-border pl-6">
                <div className="relative surface p-6">
                  <span className="absolute -left-[31px] top-8 h-3 w-3 rounded-full bg-primary" />
                  <p className="text-xs text-primary">2 meses • Tecnologia da Informação</p>
                  <h4 className="mt-2 text-lg font-semibold">
                    Estágio — Secretaria de Estado do Meio Ambiente do Maranhão
                  </h4>
                  <p className="mt-2 text-sm text-muted-foreground">
                    "Experiência na área de TI, atuando com manutenção e suporte de computadores,
                    configuração de equipamentos e atividades relacionadas à infraestrutura de
                    tecnologia."
                  </p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                Conquistas
              </h3>
              <div className="mt-5 grid gap-5">
                <div className="surface p-6">
                  <p className="text-3xl">🏆</p>
                  <h4 className="mt-3 text-xl font-bold">Campeão Nacional de Robótica</h4>
                  <p className="mt-1 text-sm text-muted-foreground">FIRA — Juazeiro do Norte</p>
                  <p className="mt-3 inline-block rounded-full bg-[var(--gradient-brand)] px-4 py-1.5 text-xs font-semibold text-primary-foreground">
                    Campeão Nacional
                  </p>
                  <div className="mt-5 overflow-hidden rounded-2xl bg-secondary/30 border border-border">
                    <img
                      src={nacionalPhoto.url}
                      alt="Pedro com o robô da equipe IEMA na competição nacional FIRA em Juazeiro do Norte"
                      className="h-auto w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="surface p-6">
                  <p className="text-3xl">🏆</p>
                  <h4 className="mt-3 text-xl font-bold">Campeão Mundial de Robótica</h4>
                  <p className="mt-1 text-sm text-muted-foreground">São Luís</p>
                  <p className="mt-3 inline-block rounded-full bg-[var(--gradient-brand)] px-4 py-1.5 text-xs font-semibold text-primary-foreground">
                    Campeão Mundial
                  </p>
                  <div className="mt-5 overflow-hidden rounded-2xl bg-secondary/30 border border-border">
                    <img
                      src={mundialPhoto.url}
                      alt="Equipe IEMA Tamancão campeã na Roboworld Cup FIRA 2024 com o robô e a bandeira da escola"
                      className="h-auto w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTATO */}
        <section id="contato" className="mx-auto max-w-6xl px-5 py-24">
          <div className="surface grid-tech px-8 py-14 text-center">
            <h2 className="mx-auto max-w-3xl text-3xl font-bold sm:text-4xl">
              Vamos transformar uma ideia em <span className="text-gradient">projeto?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              "Estou sempre buscando aprender, criar e participar de novos projetos relacionados à
              tecnologia, programação e inovação."
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {[
                { label: "Instagram", href: "https://instagram.com/pl.lisboaa" },
                { label: "GitHub", href: "https://github.com/pedrolisboa07" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-border px-5 py-2 text-sm transition-colors hover:border-primary/60 hover:bg-primary/15"
                >
                  {s.label}
                </a>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">Instagram: @pl.lisboaa · GitHub: pedrolisboa07</p>
            <a
              href="https://instagram.com/pl.lisboaa"
              className="mx-auto mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 hover:shadow-[var(--shadow-glow)]"
            >
              Entrar em contato →
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
