import type { Course, CourseChooser } from "./types";
import * as S from "./shared";

// Fontes: nutmed.com.br/cursos/pos-graduacao-presencial-nutricao-funcional/ (presencial) e
// /cursos/pos-graduacao-online-em-nutricao-clinica-ortomolecular-nutricao-funcional-e-fitoterapia/ (EAD).
// Desde 12/2026 cada modalidade tem a sua LP (pedido da NutMED, para não misturar informações).

const NAME = { title: "Pós em Nutrição de Precisão", highlight: "Funcional e Fitoterapia" };

const base = {
  ctaImage: "/img/turma-evento-provisoria.jpg",
  tape: S.TAPE,
  coordinator: {
    name: "Profa. Fernanda Neves Pinto",
    role: "Coordenadora da pós",
    bio: [
      "Nutricionista, mestre em Ciências Médicas pela UFF",
      "Pós-graduada em Nutrição Clínica Funcional e Fitoterapia Funcional",
      "Pós-graduada em Nutrição Clínica (UNIRIO), Nutrição Esportiva (UERJ) e Terapia Nutricional Enteral e Parenteral",
    ],
    photo: "/img/coord/fernanda-neves.jpg",
  },
  facultyNote: S.FACULTY_NOTE,
  topics: [
    "Fitoterapia",
    "Nutrigenética",
    "Exames laboratoriais",
    "Suplementação",
    "Manipulação magistral",
    "Nutrição funcional",
    "Ortomolecular",
    "Prática clínica",
  ],
  hook: {
    kicker: "Resolução CFN 680/2021",
    title: "Prescreva fitoterápicos sem precisar do título ASBRAN",
    text: "Pela resolução do CFN, nutricionistas com pós-graduação que tenham pelo menos 200h de fitoterapia podem prescrever fitoterápicos em todas as formas farmacêuticas. Esta pós cobre toda a carga horária e os parâmetros curriculares exigidos.",
    stat: { value: "200h+", label: "de fitoterapia na grade" },
  },
  modules: {
    title: "O que você vai aprender",
    intro: "Da base bioquímica à prática no consultório, em seis grandes eixos. A grade completa você recebe da nossa equipe.",
    groups: [
      {
        icon: "book",
        title: "Bases e avaliação",
        summary: "Bioquímica, farmacologia e exames para uma conduta individualizada.",
        items: [
          "Estruturação do atendimento em Nutrição Ortomolecular, Funcional e Fitoterapia",
          "Avaliação nutricional e clínica e interpretação de exames laboratoriais",
          "Bioquímica de macro e micronutrientes",
          "Farmacologia aplicada",
        ],
      },
      {
        icon: "dna",
        title: "Nutrição de precisão",
        summary: "Genética, toxicologia e interação entre fármacos e nutrientes.",
        items: [
          "Nutrigenética e nutrigenômica",
          "Toxicologia, farmacotécnica, manipulação magistral e interação droga-nutriente",
        ],
      },
      {
        icon: "leaf",
        title: "Fitoterapia",
        summary: "Das plantas medicinais à legislação, com reconhecimento de espécies.",
        items: [
          "Fitoterapia popular e tradicional, farmacobotânica e fitoquímica",
          "Fitofarmácia prática e reconhecimento de espécies",
          "Legislação aplicada à fitoterapia",
        ],
      },
      {
        icon: "clinic",
        title: "Aplicações clínicas",
        summary: "Condutas funcionais, ortomoleculares e fitoterápicas por sistema e fase da vida.",
        items: [
          "Distúrbios do trato gastrointestinal",
          "Doenças hepáticas",
          "Diabetes mellitus e tireoide",
          "Sistema geniturinário, doenças pulmonares, imunologia e processos inflamatórios",
          "Gestação, lactação, pediatria, saúde da mulher e envelhecimento",
          "Atividade física e dermatologia estética",
          "Obesidade",
          "Distúrbios do comportamento e ansiedade",
          "Cardiologia",
          "Doenças ósseo-metabólicas e detoxificação",
        ],
      },
      {
        icon: "lab",
        title: "Prescrição e suplementação",
        summary: "Suplementos, ortomoleculares e fitoterápicos com dose, forma e segurança.",
        items: [
          "Prescrição de suplementos e compostos ortomoleculares",
          "Prescrição de fitoterápicos em todas as formas farmacêuticas",
          "Formulação magistral e escolha da forma farmacêutica",
        ],
      },
      {
        icon: "users",
        title: "Prática e carreira",
        summary: "Atendimento supervisionado, gastronomia funcional com aulas práticas no laboratório de técnica dietética e posicionamento profissional.",
        items: [
          "Prática de atendimento na Clínica NutMed",
          "Gastronomia funcional no Laboratório de Técnica Dietética",
          "Nutrição comportamental",
          "Personal diet",
          "Marketing aplicado ao nutricionista",
          "Metodologia científica",
        ],
      },
    ],
  },
  pendingNotes: [],
} satisfies Partial<Course>;

const audienceIntro =
  "Para nutricionistas formados que querem ir além do plano alimentar e atender com os quatro enfoques mais procurados no consultório: bem-estar, desempenho no trabalho, esporte e tratamento de doenças.";
const audienceBullets = [
  "Prescrever aminoácidos, lipídios, vitaminas, minerais e nutracêuticos dentro das doses do Ministério da Saúde e das regras do CFN",
  "Interpretar exames laboratoriais e aplicar nutrigenética e nutrigenômica na conduta",
  "Escolher formas farmacêuticas e formular com manipulação magistral",
];

export const posNutricaoDePrecisaoPresencial: Course = {
  ...base,
  slug: "pos-nutricao-de-precisao-presencial",
  modality: "presencial",
  startLabel: "13 de março",
  rdConversionId: "Pós Nutrição de Precisão Funcional e Fitoterapia - Presencial",
  seo: {
    title: "Pós Presencial em Nutrição de Precisão Funcional e Fitoterapia | NutMed",
    description:
      "Pós presencial 3 em 1 para nutricionistas no Centro do Rio: 460h, início em 13/03/2027. Prescreva suplementos e fitoterápicos com segurança. MEC.",
  },
  og: {
    kicker: "Pós presencial · Turma 2027",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "Presencial 3 em 1 · 460h · Reconhecida pelo MEC",
    image: "/img/og/herbs-og.jpg",
  },
  cta: { pill: "Pós-graduação presencial", title: "Nutrição de Precisão", highlight: "Funcional e Fitoterapia" },
  hero: {
    eyebrow: "Pós-graduação presencial · Turma 2027",
    ...NAME,
    subtitle:
      "Prescreva suplementos, compostos ortomoleculares e fitoterápicos com segurança, de acordo com a individualidade bioquímica de cada paciente.",
    chips: [
      { icon: "calendar", label: "Início 13/03/2027" },
      { icon: "clock", label: "Sábados quinzenais, 8h30 às 17h30" },
      { icon: "book", label: "460h de carga horária" },
      { icon: "pin", label: "Centro do Rio de Janeiro" },
    ],
    seals: ["Reconhecida pelo MEC"],
    image: "/img/herbs-provisoria.jpg",
    imageAlt: "Ervas medicinais e chá em tábua de madeira",
  },
  stats: [
    { value: "3 em 1", label: "presencial, ao vivo e gravada" },
    { value: "460h", label: "de carga horária" },
    { value: "200h+", label: "de fitoterapia" },
    S.STAT_ALUNOS,
  ],
  audience: {
    title: "Para nutricionistas que querem prescrever com segurança",
    intro: audienceIntro,
    bullets: [...audienceBullets, "Atender pacientes reais na clínica-escola, com supervisão de docente"],
  },
  features: [
    {
      icon: "clinic",
      title: "Clínica-escola com pacientes reais",
      text: "Você atende de verdade, com supervisão de docente e discussão de cada caso. É a prática que dá segurança no consultório.",
      image: "/img/clinica-nutricionista.jpg",
    },
    S.TRES_EM_UM,
    S.NUTRIPAPO,
    S.MATERIAL_PRESENCIAL,
  ],
  modes: S.MODES_PRESENCIAL,
};

export const posNutricaoDePrecisaoEad: Course = {
  ...base,
  slug: "pos-nutricao-de-precisao-ead",
  modality: "ead",
  startLabel: "3 de fevereiro",
  rdConversionId: "Pós Nutrição de Precisão Funcional e Fitoterapia - EAD",
  seo: {
    title: "Pós EAD em Nutrição de Precisão Funcional e Fitoterapia | NutMed",
    description:
      "Pós 100% online para nutricionistas: 490h, início em 03/02/2027. Prescreva suplementos e fitoterápicos com segurança, no seu ritmo. Reconhecida pelo MEC.",
  },
  og: {
    kicker: "Pós EAD · Turma 2027",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "100% online · 490h · Reconhecida pelo MEC",
    image: "/img/og/herbs-og.jpg",
  },
  badge: S.BADGE_EAD,
  cta: { pill: "Pós-graduação EAD", title: "Nutrição de Precisão", highlight: "Funcional e Fitoterapia" },
  hero: {
    eyebrow: "Pós-graduação EAD · Turma 2027",
    modality: S.MODALITY_EAD,
    ...NAME,
    subtitle:
      "Prescreva suplementos, compostos ortomoleculares e fitoterápicos com segurança, de acordo com a individualidade bioquímica de cada paciente. 100% online, no seu ritmo.",
    chips: [...S.EAD_CHIPS, { icon: "leaf", label: "200h+ de fitoterapia" }],
    seals: ["Reconhecida pelo MEC"],
    image: "/img/herbs-provisoria.jpg",
    imageAlt: "Ervas medicinais e chá em tábua de madeira",
  },
  stats: [
    { value: "100%", label: "online, no seu ritmo" },
    { value: "490h", label: "de carga horária" },
    { value: "200h+", label: "de fitoterapia" },
    S.STAT_ALUNOS,
  ],
  audience: {
    title: "Para nutricionistas que querem prescrever com segurança",
    intro: audienceIntro,
    bullets: [...audienceBullets, "Estudar de onde estiver, com tira-dúvidas com os docentes pelo chat"],
  },
  // No EAD não há atendimento supervisionado nem laboratório: o eixo de carreira fica sem a parte prática.
  modules: {
    ...base.modules,
    groups: base.modules.groups.map((g) =>
      g.title === "Prática e carreira"
        ? { ...g, title: "Carreira", summary: "Nutrição comportamental, personal diet e posicionamento profissional.", items: g.items.slice(2) }
        : g,
    ),
  },
  features: [S.ONLINE_RITMO, S.NUTRIPAPO, S.MATERIAL_EAD, S.MEC],
  featuresGrid: true,
  featuresTitle: "Flexibilidade com docentes por perto",
  modes: S.MODES_EAD,
};

export const posNutricaoDePrecisaoEscolha: CourseChooser = {
  slug: "pos-nutricao-de-precisao",
  title: NAME.title,
  highlight: NAME.highlight,
  intro: "Escolha como você quer fazer a sua pós: presencial 3 em 1 no Centro do Rio ou 100% online.",
  image: "/img/herbs-provisoria.jpg",
  imageAlt: "Ervas medicinais e chá em tábua de madeira",
  seo: {
    title: "Pós em Nutrição de Precisão Funcional e Fitoterapia | NutMed",
    description: "Pós para nutricionistas, presencial 3 em 1 no Rio ou 100% online. Prescreva suplementos e fitoterápicos com segurança. Reconhecida pelo MEC.",
  },
  og: {
    kicker: "Pós-graduação · Turma 2027",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "Presencial ou EAD · Reconhecida pelo MEC",
    image: "/img/og/herbs-og.jpg",
  },
  options: [posNutricaoDePrecisaoPresencial, posNutricaoDePrecisaoEad],
};
