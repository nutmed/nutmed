import type { Course, CourseChooser } from "./types";
import * as S from "./shared";

// Fontes: nutmed.com.br/cursos/pos-graduacao-presencial-em-nutricao-na-obstetricia-pediatria-e-adolescencia/ (presencial)
// e /cursos/pos-graduacao-online-em-nutricao-obstetricia/ (EAD).
// Desde 12/2026 cada modalidade tem a sua LP (pedido da NutMED, para não misturar informações).

const NAME = { title: "Pós em Nutrição", highlight: "Materno-Infantil" };

const LAB_MATERNO = "Aulas práticas de introdução alimentar e terapia alimentar no Laboratório de Técnica Dietética";

const base = {
  theme: "maternal",
  ctaImage: "/img/turma-evento-provisoria.jpg",
  tape: S.TAPE,
  coordinator: {
    name: "Profa. Dra. Jamile Nogueira",
    role: "Coordenadora da pós",
    bio: [
      "Nutricionista, mestre em Nutrição Humana pela UFRJ e doutora em Epidemiologia em Saúde Pública pela Fiocruz/ENSP",
      "Professora de Nutrição Materno-Infantil na Faculdade Arthur Sá Earp Neto, onde coordenou a graduação em Nutrição",
      "Sócia e docente da NutMed",
    ],
    photo: "/img/coord/jamile-nogueira-2026.jpg",
  },
  facultyNote: S.FACULTY_NOTE,
  featuresGrid: true,
  topics: [
    "Fertilidade",
    "Pré-natal",
    "Gestação de risco",
    "Aleitamento materno",
    "Introdução alimentar",
    "Seletividade alimentar",
    "Alergias alimentares",
    "Obesidade infantil",
    "TEA e TDAH",
  ],
  modules: {
    title: "O que você vai aprender",
    intro: "Da fertilidade à adolescência, em seis grandes eixos. A grade completa você recebe da nossa equipe.",
    groups: [
      {
        icon: "dna",
        title: "Fertilidade e pré-natal",
        summary: "Fisiologia reprodutiva, assistência pré-natal e micronutrientes.",
        items: [
          "Fisiologia reprodutiva, nutrição e fertilidade",
          "Endometriose, SOP e programação metabólica",
          "Assistência nutricional pré-natal e carências na gestação",
        ],
      },
      {
        icon: "pulse",
        title: "Gestação de risco",
        summary: "Diabetes, síndromes hipertensivas, obesidade e situações especiais.",
        items: [
          "Diabetes, hipotireoidismo e síndromes hipertensivas na gestação",
          "Obesidade e cirurgia bariátrica na gestação",
          "Gestante adolescente, gemelar e doença celíaca",
        ],
      },
      {
        icon: "heart",
        title: "Lactação e aleitamento",
        summary: "Nutrição da lactante, amamentação e alimentação complementar.",
        items: [
          "Nutrição na lactação",
          "Aleitamento materno, com aula prática no presencial",
          "Introdução e alimentação complementar",
        ],
      },
      {
        icon: "check",
        title: "Pediatria e adolescência",
        summary: "Avaliação, necessidades nutricionais e alimentação em cada idade.",
        items: [
          "Avaliação nutricional em pediatria e adolescência",
          "Prematuro, CIUR e terapia nutricional em pediatria",
          "Alimentação do pré-escolar, do escolar e do adolescente",
        ],
      },
      {
        icon: "clinic",
        title: "Condições clínicas na infância",
        summary: "Alergias, seletividade, obesidade e neurodesenvolvimento.",
        items: [
          "Alergias alimentares, refluxo e doença celíaca",
          "Seletividade, obesidade e transtornos alimentares",
          "TEA, TDAH e síndrome de Down",
        ],
      },
      {
        icon: "users",
        title: "Consultório e carreira",
        summary: "Fitoterapia, nutrição em creches, comportamento e gestão de consultório.",
        items: [
          "Fitoterapia na gestação, lactação e pediatria",
          "Nutrição em creches e nutrição comportamental",
          "Marketing e montagem de consultório",
        ],
      },
    ],
  },
  pendingNotes: [],
} satisfies Partial<Course>;

const audience = {
  title: "Para nutricionistas que querem cuidar de mães e crianças",
  intro:
    "Para nutricionistas formados que querem atender tentantes, gestantes, lactantes, crianças e adolescentes com segurança, no consultório, na maternidade, no hospital ou na creche.",
  bullets: [
    "Acompanhar a nutrição da pré-concepção ao pós-parto, incluindo a gestação de risco",
    "Orientar o aleitamento materno e conduzir a introdução alimentar",
    "Avaliar o crescimento e prescrever para crianças e adolescentes",
    "Conduzir alergias, refluxo, seletividade, obesidade e transtornos alimentares na infância",
  ],
};

const docentes = {
  icon: "users",
  title: "Docentes atuantes em maternidades",
  text: "Mestres e doutores pela UFRJ, UERJ e Fiocruz que atuam em maternidades, pediatria e amamentação.",
} satisfies Course["features"][number];

const subtitle =
  "Acompanhe com segurança as 5 fases, da pré-concepção e da gestação à amamentação, à infância e à adolescência, com docentes que atuam em maternidades e hospitais de referência.";

const stat5 = { value: "5", label: "fases, da pré-concepção à adolescência" };

export const posNutricaoMaternoInfantilPresencial: Course = {
  ...base,
  slug: "pos-nutricao-materno-infantil-presencial",
  modality: "presencial",
  startLabel: "19/05/2027",
  labHighlight: LAB_MATERNO,
  clinic: S.clinicaEscola("gestantes, lactantes, crianças e adolescentes", "Aula prática de aleitamento materno", "pediatria", LAB_MATERNO),
  rdConversionId: "Pós Nutrição Materno Infantil - Presencial",
  seo: {
    title: "Pós Presencial em Nutrição Materno-Infantil | NutMed",
    description:
      "Pós presencial 3 em 1 para nutricionistas no Centro do Rio, início em 19/05/2027: 360h. Da pré-concepção à adolescência. Reconhecida pelo MEC.",
  },
  og: {
    kicker: "Pós-graduação presencial",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "Início 19/05/2027 · 3 em 1 · Reconhecida pelo MEC",
    image: "/img/og/materno-og.jpg",
  },
  featuresTitle: "Prática na Clínica Escola e docentes atuantes em maternidades",
  cta: { pill: "Pós-graduação presencial", title: "Nutrição", highlight: "Materno-Infantil" },
  hero: {
    eyebrow: "Pós-graduação presencial",
    ...NAME,
    subtitle,
    chips: [
      { icon: "calendar", label: "Início 19/05/2027" },
      { icon: "clock", label: "Quartas quinzenais, 8h30 às 17h30" },
      { icon: "book", label: "360h de carga horária" },
      { icon: "pin", label: "Centro do Rio de Janeiro" },
    ],
    seals: ["Reconhecida pelo MEC"],
    image: "/img/materno-gestante-consulta.jpg",
    imageAlt: "Gestante em consulta com a nutricionista no consultório",
  },
  stats: [{ value: "3 em 1", label: "presencial, ao vivo e gravada" }, { value: "360h", label: "de carga horária" }, stat5, S.STAT_ALUNOS],
  audience: {
    ...audience,
    bullets: [...audience.bullets, "Atender gestantes, lactantes e crianças na Clínica Escola, com supervisão de docente"],
  },
  hook: {
    icon: "heart",
    kicker: "Gestação · amamentação · infância",
    title: "Os primeiros mil dias e tudo o que vem depois",
    text: "A pós cobre toda a jornada materno-infantil, com base em evidência e na rotina de quem atende. Na sede da NutMed, com aula prática de aleitamento, Laboratório de Técnica Dietética e atendimento a gestantes, lactantes e crianças na Clínica Escola.",
    stat: { value: "360h", label: "em encontros quinzenais" },
  },
  features: [docentes, S.TRES_EM_UM, S.NUTRIPAPO, S.MATERIAL_PRESENCIAL],
  modes: S.MODES_PRESENCIAL,
};

export const posNutricaoMaternoInfantilEad: Course = {
  ...base,
  slug: "pos-nutricao-materno-infantil-ead",
  modality: "ead",
  rdConversionId: "Pós Nutrição Materno Infantil - EAD",
  seo: {
    title: "Pós EAD em Nutrição Materno-Infantil | NutMed",
    description:
      "Pós EAD para nutricionistas: 490h. Da pré-concepção à adolescência, no seu ritmo. Reconhecida pelo MEC.",
  },
  og: {
    kicker: "Pós-graduação EAD",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "EAD · 490h · Reconhecida pelo MEC",
    image: "/img/og/materno-og.jpg",
  },
  badge: S.BADGE_EAD,
  featuresTitle: "Flexibilidade com docentes atuantes em maternidades",
  cta: { pill: "Pós-graduação EAD", title: "Nutrição", highlight: "Materno-Infantil" },
  hero: {
    eyebrow: "Pós-graduação EAD",
    modality: S.MODALITY_EAD,
    ...NAME,
    subtitle: `${subtitle} EAD, no seu ritmo.`,
    chips: [...S.EAD_CHIPS, { icon: "heart", label: "Da pré-concepção à adolescência" }],
    seals: ["Reconhecida pelo MEC"],
    image: "/img/materno-gestante-consulta.jpg",
    imageAlt: "Gestante em consulta com a nutricionista no consultório",
  },
  stats: [{ value: "EAD", label: "no seu ritmo, de onde estiver" }, { value: "490h", label: "de carga horária" }, stat5, S.STAT_ALUNOS],
  audience: { ...audience, bullets: [...audience.bullets, "Estudar de onde estiver, com tira-dúvidas com os docentes pelo chat"] },
  hook: {
    icon: "heart",
    kicker: "Gestação · amamentação · infância",
    title: "Os primeiros mil dias e tudo o que vem depois",
    text: "A pós cobre toda a jornada materno-infantil, com base em evidência e na rotina de quem atende. Tudo em EAD, com aulas disponíveis 24 horas.",
    stat: { value: "490h", label: "de carga horária" },
  },
  features: [docentes, S.ONLINE_RITMO, S.NUTRIPAPO, S.MATERIAL_EAD],
  modes: S.MODES_EAD,
};

export const posNutricaoMaternoInfantilEscolha: CourseChooser = {
  slug: "pos-nutricao-materno-infantil",
  theme: "maternal",
  title: NAME.title,
  highlight: NAME.highlight,
  intro: "Escolha como você quer fazer a sua pós: presencial 3 em 1 no Centro do Rio ou EAD.",
  image: "/img/materno-gestante-consulta.jpg",
  imageAlt: "Gestante em consulta com a nutricionista no consultório",
  seo: {
    title: "Pós em Nutrição Materno-Infantil | NutMed",
    description: "Pós para nutricionistas, presencial 3 em 1 no Rio ou EAD: da pré-concepção à adolescência. Reconhecida pelo MEC.",
  },
  og: {
    kicker: "Pós-graduação · presencial ou EAD",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "Presencial ou EAD · Reconhecida pelo MEC",
    image: "/img/og/materno-og.jpg",
  },
  options: [posNutricaoMaternoInfantilPresencial, posNutricaoMaternoInfantilEad],
};
