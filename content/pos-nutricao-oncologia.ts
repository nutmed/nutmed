import type { Course, CourseChooser } from "./types";
import * as S from "./shared";

// Fontes: nutmed.com.br/cursos/pos-graduacao-presencial-em-oncologia/ (presencial) e
// /cursos/pos-graduacao-online-em-nutricao-em-oncologia/ (EAD).
// Desde 12/2026 cada modalidade tem a sua LP (pedido da NutMED). Presencial: 360h (correção da NutMED).
// Coordenação no EAD: a confirmar (a página online cita a Profa. Iris Lengruber).

const NAME = { title: "Pós em Nutrição", highlight: "em Oncologia" };

const base = {
  theme: "onco",
  badgePosition: "bottom",
  ctaImage: "/img/turma-evento-provisoria.jpg",
  tape: S.TAPE,
  coordinator: {
    name: "Profa. Dra. Emanuelly Varea Maria Wiegert",
    role: "Coordenadora da pós",
    bio: [
      "Nutricionista do Instituto Nacional de Câncer (INCA), preceptora da Residência Multiprofissional em Oncologia",
      "Doutora e mestre em Nutrição pela UFRJ, especialista em Nutrição em Oncologia pela ASBRAN",
      "Lidera o grupo de pesquisa NutriPali, de nutrição em cuidados paliativos",
    ],
    photo: "/img/coord/emanuelly-wiegert.jpg",
  },
  facultyNote: S.FACULTY_NOTE,
  featuresGrid: true,
  topics: [
    "Quimioterapia",
    "Radioterapia",
    "Imunoterapia",
    "Cirurgia oncológica",
    "TCTH",
    "Caquexia e sarcopenia",
    "Terapia nutricional",
    "Oncologia pediátrica",
    "Cuidados paliativos",
  ],
  modules: {
    title: "O que você vai aprender",
    intro: "Da prevenção aos cuidados paliativos, em seis grandes eixos. A grade completa você recebe da nossa equipe.",
    groups: [
      {
        icon: "dna",
        title: "Bases da oncologia",
        summary: "Carcinogênese, metabolismo tumoral e diagnóstico.",
        items: [
          "Carcinogênese, fatores de risco e de proteção",
          "Metabolismo tumoral e farmacologia",
          "Diagnóstico, exames laboratoriais e bases do tratamento",
        ],
      },
      {
        icon: "check",
        title: "Avaliação nutricional",
        summary: "ASG-PPP, sarcopenia, caquexia e necessidades nutricionais.",
        items: [
          "Triagem e avaliação nutricional com ASG-PPP",
          "Sarcopenia e caquexia no câncer",
          "Recomendações nutricionais e micronutrientes",
        ],
      },
      {
        icon: "pulse",
        title: "Nutrição no tratamento",
        summary: "Quimio, radio, imuno e hormonioterapia, cirurgia e TCTH.",
        items: [
          "Tratamentos clínico, radioterápico e cirúrgico",
          "Transplante de células-tronco hematopoiéticas (TCTH)",
          "Sintomas de impacto nutricional e dietas restritivas",
        ],
      },
      {
        icon: "clinic",
        title: "Terapia nutricional",
        summary: "Oral, enteral e parenteral, do paciente crítico à pediatria.",
        items: [
          "Terapia nutricional oral, enteral e parenteral",
          "Paciente crítico e oncologia pediátrica",
          "Técnica dietética aplicada à oncologia",
        ],
      },
      {
        icon: "leaf",
        title: "Prevenção e evidências",
        summary: "Compostos bioativos, microbiota, suplementação e mitos.",
        items: [
          "Compostos bioativos e quimioprevenção",
          "Microbiota, suplementação e fitoterapia",
          "Mitos sobre alimentação e câncer",
        ],
      },
      {
        icon: "users",
        title: "Cuidado integral",
        summary: "Estilo de vida, cuidados paliativos e equipe multiprofissional.",
        items: [
          "Estilo de vida e atividade física após o tratamento",
          "Cuidados paliativos e home care",
          "Psico-oncologia e abordagem multiprofissional",
        ],
      },
    ],
  },
  pendingNotes: ["EAD: confirmar a coordenação (a página online cita a Profa. Iris Lengruber)"],
} satisfies Partial<Course>;

const audience = {
  title: "Para nutricionistas que querem atuar na oncologia",
  intro:
    "Para nutricionistas formados que querem atender pacientes com câncer com segurança, no hospital, no ambulatório, na clínica de oncologia, no home care ou no consultório.",
  bullets: [
    "Avaliar o estado nutricional com ASG-PPP e identificar sarcopenia e caquexia",
    "Conduzir a nutrição durante quimio, radio, imuno e hormonioterapia e na cirurgia",
    "Prescrever terapia nutricional oral, enteral e parenteral",
    "Manejar sintomas de impacto nutricional e responder aos mitos sobre dieta e câncer",
    "Acompanhar crianças e pacientes em cuidados paliativos",
  ],
};

const docentes = {
  icon: "users",
  title: "Docentes que estão no INCA",
  text: "Nutricionistas, oncologistas e equipe multiprofissional do INCA e de centros de referência.",
} satisfies Course["features"][number];

const subtitle =
  "Cuide do paciente oncológico em todas as fases, da prevenção ao tratamento e aos cuidados paliativos, com docentes que atuam no INCA e em centros de referência.";

export const posNutricaoOncologiaPresencial: Course = {
  ...base,
  slug: "pos-nutricao-oncologia-presencial",
  modality: "presencial",
  clinic: S.clinicaEscola("pacientes reais"),
  startLabel: "27 de abril",
  rdConversionId: "Pós Nutrição em Oncologia - Presencial",
  seo: {
    title: "Pós Presencial em Nutrição em Oncologia | NutMed",
    description:
      "Pós presencial 3 em 1 para nutricionistas no Centro do Rio: 360h, início em 27/04/2027, com docentes do INCA. Reconhecida pelo MEC.",
  },
  og: {
    kicker: "Pós presencial · Turma 2027",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "Presencial 3 em 1 · 360h · Reconhecida pelo MEC",
    image: "/img/og/oncologia-og.jpg",
  },
  featuresTitle: "Prática na Clínica Escola e docentes do INCA",
  cta: { pill: "Pós-graduação presencial", title: "Nutrição", highlight: "em Oncologia" },
  hero: {
    eyebrow: "Pós-graduação presencial · Turma 2027",
    ...NAME,
    subtitle,
    chips: [
      { icon: "calendar", label: "Início 27/04/2027" },
      { icon: "clock", label: "Terças quinzenais, 8h30 às 17h30" },
      { icon: "book", label: "360h de carga horária" },
      { icon: "pin", label: "Centro do Rio de Janeiro" },
    ],
    seals: ["Reconhecida pelo MEC"],
    image: "/img/oncologia-consulta.jpg",
    imageAlt: "Nutricionista em consulta com paciente em tratamento oncológico",
  },
  stats: [
    { value: "3 em 1", label: "presencial, ao vivo e gravada" },
    { value: "360h", label: "de carga horária" },
    { value: "INCA", label: "no corpo docente" },
    S.STAT_ALUNOS,
  ],
  audience: { ...audience, bullets: [...audience.bullets, "Atender pacientes reais na Clínica Escola, com supervisão de docente"] },
  hook: {
    icon: "heart",
    kicker: "Prevenção · tratamento · cuidado",
    title: "A nutrição faz diferença em cada fase do tratamento",
    text: "A pós cobre toda a jornada do paciente oncológico, com base em evidência e na rotina de quem atende. Na sede da NutMed, com atendimento a pacientes reais na Clínica Escola e Laboratório de Técnica Dietética aplicada à oncologia.",
    stat: { value: "360h", label: "em encontros quinzenais" },
  },
  features: [docentes, S.TRES_EM_UM, S.NUTRIPAPO, S.MATERIAL_PRESENCIAL],
  modes: S.MODES_PRESENCIAL,
};

export const posNutricaoOncologiaEad: Course = {
  ...base,
  slug: "pos-nutricao-oncologia-ead",
  modality: "ead",
  startLabel: "3 de fevereiro",
  rdConversionId: "Pós Nutrição em Oncologia - EAD",
  seo: {
    title: "Pós EAD em Nutrição em Oncologia | NutMed",
    description:
      "Pós EAD para nutricionistas: 490h, início em 03/02/2027, com docentes do INCA. Da prevenção aos cuidados paliativos. Reconhecida pelo MEC.",
  },
  og: {
    kicker: "Pós EAD · Turma 2027",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "EAD · 490h · Reconhecida pelo MEC",
    image: "/img/og/oncologia-og.jpg",
  },
  badge: S.BADGE_EAD,
  featuresTitle: "Flexibilidade com docentes do INCA",
  cta: { pill: "Pós-graduação EAD", title: "Nutrição", highlight: "em Oncologia" },
  hero: {
    eyebrow: "Pós-graduação EAD · Turma 2027",
    modality: S.MODALITY_EAD,
    ...NAME,
    subtitle: `${subtitle} EAD, no seu ritmo.`,
    chips: [...S.EAD_CHIPS, { icon: "ribbon", label: "Adultos, idosos e pediatria" }],
    seals: ["Reconhecida pelo MEC"],
    image: "/img/oncologia-consulta.jpg",
    imageAlt: "Nutricionista em consulta com paciente em tratamento oncológico",
  },
  stats: [
    { value: "EAD", label: "no seu ritmo, de onde estiver" },
    { value: "490h", label: "de carga horária" },
    { value: "INCA", label: "no corpo docente" },
    S.STAT_ALUNOS,
  ],
  audience: { ...audience, bullets: [...audience.bullets, "Estudar de onde estiver, com tira-dúvidas com os docentes pelo chat"] },
  hook: {
    icon: "heart",
    kicker: "Prevenção · tratamento · cuidado",
    title: "A nutrição faz diferença em cada fase do tratamento",
    text: "A pós cobre toda a jornada do paciente oncológico, com base em evidência e na rotina de quem atende. Tudo em EAD, com aulas disponíveis 24 horas.",
    stat: { value: "490h", label: "de carga horária" },
  },
  features: [docentes, S.ONLINE_RITMO, S.NUTRIPAPO, S.MATERIAL_EAD],
  modes: S.MODES_EAD,
};

export const posNutricaoOncologiaEscolha: CourseChooser = {
  slug: "pos-nutricao-oncologia",
  theme: "onco",
  title: NAME.title,
  highlight: NAME.highlight,
  intro: "Escolha como você quer fazer a sua pós: presencial 3 em 1 no Centro do Rio ou EAD.",
  image: "/img/oncologia-consulta.jpg",
  imageAlt: "Nutricionista em consulta com paciente em tratamento oncológico",
  seo: {
    title: "Pós em Nutrição em Oncologia | NutMed",
    description: "Pós para nutricionistas, presencial 3 em 1 no Rio ou EAD, com docentes do INCA: da prevenção aos cuidados paliativos. Reconhecida pelo MEC.",
  },
  og: {
    kicker: "Pós-graduação · Turma 2027",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "Presencial ou EAD · Reconhecida pelo MEC",
    image: "/img/og/oncologia-og.jpg",
  },
  options: [posNutricaoOncologiaPresencial, posNutricaoOncologiaEad],
};
