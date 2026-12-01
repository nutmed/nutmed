import type { Course, CourseChooser } from "./types";
import * as S from "./shared";

// Fontes: nutmed.com.br/cursos/pos-graduacao-nutricao-clinica-e-metabolismo/ (EAD) e
// /cursos/pos-graduacao-presencial-em-nutricao-clinica/ (presencial 3 em 1).
// Desde 12/2026 cada modalidade tem a sua LP (pedido da NutMED, para não misturar informações).
// Coordenação: o site não informa; pendente com a NutMED.

const NAME = { title: "Pós em Nutrição Clínica", highlight: "Ambulatorial e Hospitalar" };

const base = {
  theme: "clinical",
  ctaImage: "/img/turma-evento-provisoria.jpg",
  tape: S.TAPE,
  facultyNote: S.FACULTY_NOTE,
  topics: [
    "Terapia enteral e parenteral",
    "Paciente crítico",
    "Exames laboratoriais",
    "Oncologia",
    "Doenças renais",
    "Obesidade e bariátrica",
    "Geriatria e home care",
    "Comportamento alimentar",
  ],
  modules: {
    title: "O que você vai aprender",
    intro: "Da bioquímica à conduta no hospital e no consultório, em seis grandes eixos. A grade completa você recebe da nossa equipe.",
    groups: [
      {
        icon: "book",
        title: "Bases e avaliação",
        summary: "Bioquímica, avaliação nutricional, exames e interação droga-nutriente.",
        items: [
          "Bioquímica e metabolismo de macro e micronutrientes",
          "Avaliação e diagnóstico do estado nutricional e interpretação de exames laboratoriais",
          "Farmacologia e interação droga-nutrientes",
        ],
      },
      {
        icon: "clinic",
        title: "Terapia nutricional hospitalar",
        summary: "Nutrição enteral e parenteral, imunomodulação e paciente crítico.",
        items: [
          "Terapia nutricional enteral e parenteral, legislação e imunomodulação",
          "Terapia nutricional no paciente crítico",
        ],
      },
      {
        icon: "lab",
        title: "Doenças crônicas e metabólicas",
        summary: "Cardiovasculares, diabetes, tireoide, rins, obesidade e cirurgia bariátrica.",
        items: [
          "Doenças cardiovasculares, diabetes mellitus e tireoide",
          "Doenças renais",
          "Obesidade e cirurgia bariátrica",
        ],
      },
      {
        icon: "file",
        title: "Sistemas e condições clínicas",
        summary: "Trato gastrointestinal, câncer, doenças pulmonares, neurológicas e mais.",
        items: [
          "Doenças do trato gastrointestinal e glândulas anexas",
          "Câncer",
          "Doenças ósseas, pulmonares, neurológicas e reumatológicas",
          "Geriatria e home care",
        ],
      },
      {
        icon: "chat",
        title: "Comportamento e saúde mental",
        summary: "Transtornos alimentares, ansiedade, depressão e nutrição comportamental.",
        items: [
          "Transtornos do comportamento alimentar",
          "Ansiedade e depressão",
          "Nutrição comportamental",
          "Vegetarianismo",
        ],
      },
      {
        icon: "users",
        title: "Consultório e carreira",
        summary: "Personal diet, gastronomia clínica e marketing.",
        items: [
          "Marketing aplicado ao nutricionista e personal diet",
          "Gastronomia aplicada à nutrição clínica",
        ],
      },
    ],
  },
  pendingNotes: ["Coordenação do curso (o site não informa)", "Presencial: data de início da turma 2027"],
} satisfies Partial<Course>;

const audience = {
  title: "Para nutricionistas que querem atuar com segurança na clínica",
  intro:
    "Para nutricionistas formados que querem dominar a terapia nutricional nas principais doenças e atender com confiança no hospital, no ambulatório, no consultório e em home care.",
  bullets: [
    "Avaliar o estado nutricional e interpretar exames laboratoriais para decidir a conduta",
    "Indicar e acompanhar terapia nutricional enteral e parenteral, inclusive no paciente crítico",
    "Montar a dietoterapia de doenças cardiovasculares, renais, hepáticas, oncológicas e do diabetes",
    "Considerar interações entre fármacos e nutrientes em cada prescrição",
  ],
};

const docentes = {
  icon: "users",
  title: "Docentes que estão no hospital",
  text: "Mestres e doutores que atuam em hospitais de referência do Rio, como o INCA e o HUCFF/UFRJ, e levam para a aula os casos que atendem no dia a dia.",
  image: "/img/clinica-docentes-hospital.jpg",
} satisfies Course["features"][number];

const subtitle =
  "Conduza com segurança a terapia nutricional do paciente, do leito hospitalar ao consultório, com base em bioquímica, fisiopatologia e exames.";

export const posNutricaoClinicaPresencial: Course = {
  ...base,
  slug: "pos-nutricao-clinica-presencial",
  modality: "presencial",
  clinic: S.clinicaEscola("pacientes reais"),
  startLabel: "Turma 2027",
  rdConversionId: "Pós Nutrição Clínica Ambulatorial e Hospitalar - Presencial",
  seo: {
    title: "Pós Presencial em Nutrição Clínica Ambulatorial e Hospitalar | NutMed",
    description:
      "Pós presencial 3 em 1 para nutricionistas no Centro do Rio: 460h, turmas às quartas ou aos sábados, com prática na clínica-escola. Reconhecida pelo MEC.",
  },
  og: {
    kicker: "Pós presencial · Turma 2027",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "Presencial 3 em 1 · 460h · Reconhecida pelo MEC",
    image: "/img/og/clinica-og.jpg",
  },
  featuresTitle: "Prática na clínica-escola e docentes do hospital",
  cta: { pill: "Pós-graduação presencial", title: "Nutrição Clínica", highlight: "Ambulatorial e Hospitalar" },
  hero: {
    eyebrow: "Pós-graduação presencial · Turma 2027",
    ...NAME,
    subtitle,
    chips: [
      { icon: "clock", label: "Quartas ou sábados quinzenais, 8h30 às 17h30" },
      { icon: "book", label: "460h de carga horária" },
      { icon: "pin", label: "Centro do Rio de Janeiro" },
      { icon: "clinic", label: "Prática na clínica-escola" },
    ],
    seals: ["Reconhecida pelo MEC"],
    image: "/img/nutricao-clinica-hospital.jpg",
    imageAlt: "Nutricionista levando a refeição a uma paciente em ambiente de saúde",
  },
  stats: [
    { value: "3 em 1", label: "presencial, ao vivo e gravada" },
    { value: "460h", label: "de carga horária" },
    { value: "20+", label: "temas de terapia nutricional" },
    S.STAT_ALUNOS,
  ],
  audience: { ...audience, bullets: [...audience.bullets, "Atender pacientes reais na clínica-escola, com supervisão de docente"] },
  hook: {
    icon: "clinic",
    kicker: "Hospital · ambulatório · consultório",
    title: "Uma pós para todos os cenários da nutrição clínica",
    text: "Da UTI ao atendimento no consultório, a pós cobre a terapia nutricional nas principais doenças, com a base bioquímica e farmacológica que sustenta cada decisão. Na sede da NutMed, com prática na clínica-escola e no Laboratório de Técnica Dietética.",
    stat: { value: "460h", label: "em 36 encontros quinzenais" },
  },
  features: [docentes, S.TRES_EM_UM, S.NUTRIPAPO, S.MATERIAL_PRESENCIAL],
  modes: S.MODES_PRESENCIAL,
};

export const posNutricaoClinicaEad: Course = {
  ...base,
  slug: "pos-nutricao-clinica-ead",
  modality: "ead",
  startLabel: "3 de fevereiro",
  rdConversionId: "Pós Nutrição Clínica Ambulatorial e Hospitalar - EAD",
  seo: {
    title: "Pós EAD em Nutrição Clínica Ambulatorial e Hospitalar | NutMed",
    description:
      "Pós EAD para nutricionistas: 490h, início em 03/02/2027. Terapia nutricional do hospital ao consultório, no seu ritmo. Reconhecida pelo MEC.",
  },
  og: {
    kicker: "Pós EAD · Turma 2027",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "EAD · 490h · Reconhecida pelo MEC",
    image: "/img/og/clinica-og.jpg",
  },
  badge: S.BADGE_EAD,
  featuresTitle: "Flexibilidade com docentes do hospital",
  cta: { pill: "Pós-graduação EAD", title: "Nutrição Clínica", highlight: "Ambulatorial e Hospitalar" },
  hero: {
    eyebrow: "Pós-graduação EAD · Turma 2027",
    modality: S.MODALITY_EAD,
    ...NAME,
    subtitle: `${subtitle} EAD, no seu ritmo.`,
    chips: [...S.EAD_CHIPS, { icon: "clinic", label: "Hospital, ambulatório e consultório" }],
    seals: ["Reconhecida pelo MEC"],
    image: "/img/nutricao-clinica-hospital.jpg",
    imageAlt: "Nutricionista levando a refeição a uma paciente em ambiente de saúde",
  },
  stats: [
    { value: "EAD", label: "no seu ritmo, de onde estiver" },
    { value: "490h", label: "de carga horária" },
    { value: "20+", label: "temas de terapia nutricional" },
    S.STAT_ALUNOS,
  ],
  audience: { ...audience, bullets: [...audience.bullets, "Estudar de onde estiver, com tira-dúvidas com os docentes pelo chat"] },
  hook: {
    icon: "clinic",
    kicker: "Hospital · ambulatório · consultório",
    title: "Uma pós para todos os cenários da nutrição clínica",
    text: "Da UTI ao atendimento no consultório, a pós cobre a terapia nutricional nas principais doenças, com a base bioquímica e farmacológica que sustenta cada decisão. Tudo em EAD, com aulas disponíveis 24 horas.",
    stat: { value: "490h", label: "de carga horária" },
  },
  features: [docentes, S.ONLINE_RITMO, S.NUTRIPAPO, S.MATERIAL_EAD],
  modes: S.MODES_EAD,
};

export const posNutricaoClinicaEscolha: CourseChooser = {
  slug: "pos-nutricao-clinica",
  theme: "clinical",
  title: NAME.title,
  highlight: NAME.highlight,
  intro: "Escolha como você quer fazer a sua pós: presencial 3 em 1 no Centro do Rio ou EAD.",
  image: "/img/nutricao-clinica-hospital.jpg",
  imageAlt: "Nutricionista levando a refeição a uma paciente em ambiente de saúde",
  seo: {
    title: "Pós em Nutrição Clínica Ambulatorial e Hospitalar | NutMed",
    description: "Pós para nutricionistas, presencial 3 em 1 no Rio ou EAD, do hospital ao consultório. Reconhecida pelo MEC.",
  },
  og: {
    kicker: "Pós-graduação · Turma 2027",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "Presencial ou EAD · Reconhecida pelo MEC",
    image: "/img/og/clinica-og.jpg",
  },
  options: [posNutricaoClinicaPresencial, posNutricaoClinicaEad],
};
