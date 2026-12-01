import type { Course, CourseChooser } from "./types";
import * as S from "./shared";

// Fontes: nutmed.com.br/cursos/pos-graduacao-em-nutricao-esportiva/ (presencial) e
// /cursos/pos-graduacao-online-em-nutricao-esportiva/ (EAD).
// Desde 12/2026 cada modalidade tem a sua LP (pedido da NutMED). Presencial: 360h (correção da NutMED).

const NAME = { title: "Pós em Nutrição", highlight: "Esportiva" };

const base = {
  theme: "sport",
  ctaImage: "/img/turma-evento-provisoria.jpg",
  tape: S.TAPE,
  coordinator: {
    name: "Prof. Dr. Gustavo Chicaybam",
    role: "Coordenador da pós",
    bio: [
      "Nutricionista, doutor e mestre em Química Biológica pela UFRJ",
      "Professor de graduação em Nutrição na FASE (Petrópolis) e na UVA (RJ)",
    ],
    photo: "/img/coord/gustavo-chicaybam.jpg",
  },
  facultyNote: S.FACULTY_NOTE,
  topics: [
    "Bioquímica do exercício",
    "Composição corporal",
    "Periodização nutricional",
    "Recursos ergogênicos",
    "Suplementação",
    "Força e endurance",
    "Exames laboratoriais",
    "Doping",
  ],
  modules: {
    title: "O que você vai aprender",
    intro: "Da fisiologia do exercício à conduta no consultório, em seis grandes eixos. A grade completa você recebe da nossa equipe.",
    groups: [
      {
        icon: "dna",
        title: "Bases do exercício",
        summary: "Bioquímica, fisiologia e as demandas de cada modalidade.",
        items: [
          "Bioquímica e fisiologia do exercício",
          "Bases moleculares para a nutrição esportiva",
          "Nutrigenômica e epigenética no esporte",
        ],
      },
      {
        icon: "check",
        title: "Avaliação do atleta",
        summary: "Composição corporal, avaliação nutricional e exames laboratoriais.",
        items: [
          "Métodos de avaliação nutricional e composição corporal",
          "Interpretação de exames laboratoriais de quem treina",
          "Estruturação do atendimento ao desportista e ao atleta",
        ],
      },
      {
        icon: "file",
        title: "Prescrição e periodização",
        summary: "Macro e micronutrientes, hidratação e periodização nutricional.",
        items: [
          "Prescrição de macronutrientes, micronutrientes e hidratação",
          "Periodização nutricional na atividade física",
          "Modalidades de força e de endurance",
        ],
      },
      {
        icon: "lab",
        title: "Suplementação e ergogênicos",
        summary: "Recursos ergogênicos, fitoterapia e o que é doping.",
        items: [
          "Recursos ergogênicos e suplementação nutricional",
          "Fitoterapia e nutrição funcional na atividade física",
          "Recursos farmacológicos e doping",
        ],
      },
      {
        icon: "pulse",
        title: "Condições clínicas no esporte",
        summary: "Imunologia, saúde intestinal, obesidade e doenças crônicas.",
        items: [
          "Imunologia e saúde intestinal no esporte",
          "Condições clínicas em praticantes de atividade física e atletas",
          "Obesidade, nutrição estética e vegetarianismo no esporte",
        ],
      },
      {
        icon: "users",
        title: "Consultório e carreira",
        summary: "Comportamento, gastronomia, marketing e gestão do consultório.",
        items: [
          "Nutrição comportamental aplicada ao esporte",
          "Gastronomia aplicada à nutrição esportiva",
          "Marketing, personal diet e gestão de consultório",
        ],
      },
    ],
  },
  pendingNotes: ["Presencial: data de início da turma 2027"],
} satisfies Partial<Course>;

const audience = {
  title: "Para nutricionistas que querem atuar com quem treina",
  intro:
    "Para nutricionistas formados que querem atender praticantes de atividade física e atletas com segurança, do consultório à academia e ao clube.",
  bullets: [
    "Entender as demandas fisiológicas e bioquímicas de cada modalidade esportiva",
    "Avaliar composição corporal e interpretar exames de quem treina",
    "Prescrever dieta, hidratação e periodização nutricional para cada fase do treino",
    "Indicar suplementos e recursos ergogênicos com base em evidência, sem riscos de doping",
  ],
};

const docentes = {
  icon: "users",
  title: "Docentes que vivem o esporte",
  text: "Mestres e doutores em bioquímica e ciência do exercício, com nutricionistas que atendem clubes e atletas olímpicos e levam para a aula o que funciona no dia a dia.",
  image: "/img/esportiva-laboratorio.jpg",
} satisfies Course["features"][number];

const subtitle =
  "Avalie, prescreva e suplemente com segurança, de quem treina por saúde a atletas de alto rendimento, com base em fisiologia, bioquímica e composição corporal.";

export const posNutricaoEsportivaPresencial: Course = {
  ...base,
  slug: "pos-nutricao-esportiva-presencial",
  modality: "presencial",
  clinic: S.clinicaEscola("pacientes reais", "Aula prática de avaliação da composição corporal", {
    src: "/img/clinica-escola/composicao-corporal.jpg",
    alt: "Aula prática de avaliação da composição corporal",
  }),
  startLabel: "Turma 2027",
  rdConversionId: "Pós Nutrição Esportiva - Presencial",
  seo: {
    title: "Pós Presencial em Nutrição Esportiva | NutMed",
    description:
      "Pós presencial 3 em 1 para nutricionistas no Centro do Rio: 360h, com aulas práticas de composição corporal e clínica-escola. Reconhecida pelo MEC.",
  },
  og: {
    kicker: "Pós presencial · Turma 2027",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "Presencial 3 em 1 · 360h · Reconhecida pelo MEC",
    image: "/img/og/esportiva-og.jpg",
  },
  featuresTitle: "Ciência do exercício, prática e docentes do esporte",
  cta: { pill: "Pós-graduação presencial", title: "Nutrição", highlight: "Esportiva" },
  hero: {
    eyebrow: "Pós-graduação presencial · Turma 2027",
    ...NAME,
    subtitle,
    chips: [
      { icon: "clock", label: "Quintas quinzenais, 8h30 às 17h30" },
      { icon: "book", label: "360h de carga horária" },
      { icon: "pin", label: "Centro do Rio de Janeiro" },
      { icon: "bolt", label: "Aula prática de composição corporal" },
    ],
    seals: ["Reconhecida pelo MEC"],
    image: "/img/esportiva-corrida.jpg",
    imageAlt: "Corredora sorrindo durante o treino ao ar livre",
  },
  stats: [
    { value: "3 em 1", label: "presencial, ao vivo e gravada" },
    { value: "360h", label: "de carga horária" },
    { value: "18", label: "temas da nutrição esportiva" },
    S.STAT_ALUNOS,
  ],
  audience: {
    ...audience,
    bullets: [...audience.bullets, "Praticar avaliação de composição corporal e atender na clínica-escola, com supervisão de docente"],
  },
  hook: {
    icon: "bolt",
    kicker: "Saúde · performance · alto rendimento",
    title: "Do treino de quem está começando ao atleta de competição",
    text: "A pós une nutrição e ciência do exercício: fisiologia, composição corporal, suplementação e as particularidades de força e endurance. Na sede da NutMed, com aulas práticas, atendimento na clínica-escola e Laboratório de Técnica Dietética.",
    stat: { value: "360h", label: "em encontros quinzenais" },
  },
  features: [docentes, S.TRES_EM_UM, S.NUTRIPAPO, S.MATERIAL_PRESENCIAL],
  modes: S.MODES_PRESENCIAL,
};

export const posNutricaoEsportivaEad: Course = {
  ...base,
  slug: "pos-nutricao-esportiva-ead",
  modality: "ead",
  startLabel: "3 de fevereiro",
  rdConversionId: "Pós Nutrição Esportiva - EAD",
  seo: {
    title: "Pós EAD em Nutrição Esportiva | NutMed",
    description:
      "Pós EAD para nutricionistas: 490h, início em 03/02/2027. Avaliação, prescrição e suplementação no esporte, no seu ritmo. Reconhecida pelo MEC.",
  },
  og: {
    kicker: "Pós EAD · Turma 2027",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "EAD · 490h · Reconhecida pelo MEC",
    image: "/img/og/esportiva-og.jpg",
  },
  badge: S.BADGE_EAD,
  featuresTitle: "Flexibilidade com docentes do esporte",
  cta: { pill: "Pós-graduação EAD", title: "Nutrição", highlight: "Esportiva" },
  hero: {
    eyebrow: "Pós-graduação EAD · Turma 2027",
    modality: S.MODALITY_EAD,
    ...NAME,
    subtitle: `${subtitle} EAD, no seu ritmo.`,
    chips: [...S.EAD_CHIPS, { icon: "bolt", label: "Força, endurance e alto rendimento" }],
    seals: ["Reconhecida pelo MEC"],
    image: "/img/esportiva-corrida.jpg",
    imageAlt: "Corredora sorrindo durante o treino ao ar livre",
  },
  stats: [
    { value: "EAD", label: "no seu ritmo, de onde estiver" },
    { value: "490h", label: "de carga horária" },
    { value: "18", label: "temas da nutrição esportiva" },
    S.STAT_ALUNOS,
  ],
  audience: { ...audience, bullets: [...audience.bullets, "Estudar de onde estiver, com tira-dúvidas com os docentes pelo chat"] },
  hook: {
    icon: "bolt",
    kicker: "Saúde · performance · alto rendimento",
    title: "Do treino de quem está começando ao atleta de competição",
    text: "A pós une nutrição e ciência do exercício: fisiologia, composição corporal, suplementação e as particularidades de força e endurance. Tudo em EAD, com aulas disponíveis 24 horas.",
    stat: { value: "490h", label: "de carga horária" },
  },
  features: [docentes, S.ONLINE_RITMO, S.NUTRIPAPO, S.MATERIAL_EAD],
  modes: S.MODES_EAD,
};

export const posNutricaoEsportivaEscolha: CourseChooser = {
  slug: "pos-nutricao-esportiva",
  theme: "sport",
  title: NAME.title,
  highlight: NAME.highlight,
  intro: "Escolha como você quer fazer a sua pós: presencial 3 em 1 no Centro do Rio ou EAD.",
  image: "/img/esportiva-corrida.jpg",
  imageAlt: "Corredora sorrindo durante o treino ao ar livre",
  seo: {
    title: "Pós em Nutrição Esportiva | NutMed",
    description: "Pós para nutricionistas, presencial 3 em 1 no Rio ou EAD: avaliação, prescrição e suplementação no esporte. Reconhecida pelo MEC.",
  },
  og: {
    kicker: "Pós-graduação · Turma 2027",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "Presencial ou EAD · Reconhecida pelo MEC",
    image: "/img/og/esportiva-og.jpg",
  },
  options: [posNutricaoEsportivaPresencial, posNutricaoEsportivaEad],
};
