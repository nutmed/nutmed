import type { Course, Coordinator, IconName, ModuleGroup } from "./types";
import * as S from "./shared";

// Base das LPs de cursos de ATUALIZAÇÃO online (aulas gravadas): versão clara, sem MEC, sem preço e sem data.
// Cada curso passa só o que muda; o resto (selo, modalidades, CTA, certificado) é igual em todos.

type OnlineInput = {
  slug: string;
  theme: Course["theme"];
  /** Nome do curso no RD Station (sem data). */
  rd: string;
  /** Título do hero em duas partes: title + highlight (o highlight fica em destaque). */
  title: string;
  highlight: string;
  /** Título curto para a imagem de compartilhamento e o círculo do CTA (padrão: title/highlight). */
  short?: { title: string; highlight: string };
  seoTitle: string;
  seoDescription: string;
  ogFooter: string;
  subtitle: string;
  /** Terceiro chip do hero (os outros são aulas gravadas, online e certificado). */
  chip: { icon: IconName; label: string };
  image: string;
  imageAlt: string;
  ogImage: string;
  teacher?: Coordinator;
  stats: Course["stats"];
  topics: string[];
  audience: Course["audience"];
  hook: Course["hook"];
  modulesIntro: string;
  modules: ModuleGroup[];
  /** Dois diferenciais do curso (os outros dois são aulas gravadas e certificado). */
  features: [Course["features"][number], Course["features"][number]];
  featuresTitle: string;
  pendingNotes?: string[];
};

export function atualizacaoOnline(c: OnlineInput): Course {
  const short = c.short ?? { title: c.title, highlight: c.highlight };
  return {
    slug: c.slug,
    program: "atualizacao",
    look: "light",
    modality: "ead",
    theme: c.theme,
    ctaImage: "/img/turma-evento-provisoria.jpg",
    tape: "Inscrições abertas · Comece hoje",
    rdConversionId: c.rd,
    coordinator: c.teacher,
    featuresGrid: true,
    seo: { title: `${c.seoTitle} | Curso de atualização | NutMed`, description: c.seoDescription },
    og: { kicker: "Curso de atualização online", title: short.title, highlight: short.highlight, footer: c.ogFooter, image: c.ogImage },
    badge: { ring: "ATUALIZAÇÃO • ONLINE • NUTMED •", strong: "No seu", text: "ritmo", label: "Curso online, no seu ritmo" },
    featuresTitle: c.featuresTitle,
    cta: { pill: "Curso de atualização", title: short.title, highlight: short.highlight, note: "Online · aulas gravadas" },
    hero: {
      eyebrow: "Curso de atualização",
      modality: { before: "Curso", strong: "online", after: "· aulas gravadas" },
      title: c.title,
      highlight: c.highlight,
      subtitle: c.subtitle,
      chips: [
        { icon: "play", label: "Aulas gravadas" },
        { icon: "globe", label: "Online, no seu ritmo" },
        c.chip,
        { icon: "file", label: "Certificado de participação" },
      ],
      seals: [],
      image: c.image,
      imageAlt: c.imageAlt,
    },
    stats: [...c.stats, S.STAT_ALUNOS],
    topics: c.topics,
    audience: c.audience,
    hook: c.hook,
    modules: { title: "O que você vai aprender", intro: c.modulesIntro, groups: c.modules },
    features: [
      { icon: "play", title: "Aulas gravadas", text: "Assista quando e onde quiser, quantas vezes precisar." },
      ...c.features,
      { icon: "file", title: "Certificado", text: "Certificado de participação para nutricionistas e estudantes de nutrição." },
    ],
    modes: [
      { icon: "globe", title: "Online" },
      { icon: "play", title: "Aulas gravadas" },
    ],
    pendingNotes: ["Confirmar a carga horária (o site não informa)", "Foto de capa: licença Magnific a baixar", ...(c.pendingNotes ?? [])],
  };
}

export const FERNANDA_NEVES: Coordinator = {
  name: "Profa. Fernanda Neves Pinto",
  role: "Professora do curso",
  bio: [
    "Coordenadora da Pós em Nutrição de Precisão Funcional e Fitoterapia da NutMed",
    "Mestre em Ciências Médicas pela UFF",
    "Pós-graduada em Nutrição Clínica (UNIRIO), Esportiva (UERJ), Clínica Funcional e Fitoterapia Funcional",
  ],
  photo: "/img/coord/fernanda-neves.jpg",
};

export const BIANCA_INNOCENCIO: Coordinator = {
  name: "Profa. Bianca Maria Innocencio",
  role: "Professora do curso",
  bio: [
    "Coordenadora da Pós em Nutrição em Saúde da Mulher da NutMed",
    "Mestre em Ensino na Saúde pela UFF",
    "Mais de 14 anos de atendimento em emagrecimento, fertilidade e saúde da mulher",
    "Especialista em Nutrição Clínica Funcional, com pós em Fitoterapia",
  ],
  photo: "/img/coord/bianca-innocencio.jpg",
};
