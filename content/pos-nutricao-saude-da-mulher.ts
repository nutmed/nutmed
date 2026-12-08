import type { Course } from "./types";
import * as S from "./shared";
import { DEPOIMENTOS_SAUDE_DA_MULHER } from "./testimonials";

// Fonte: nutmed.com.br/cursos/nutricao-em-saude-da-mulher/ ("Pós-graduação em Nutrição em Saúde da Mulher,
// Emagrecimento e Estética"), lida em 01/12/2026.
// Curso SÓ presencial 3 em 1 (confirmado pela NutMed em 12/2026): uma única LP, sem versão EAD e sem página de escolha.

const LAB_MULHER = "Aulas práticas no Laboratório de Técnica Dietética";

export const posNutricaoSaudeDaMulher: Course = {
  testimonials: DEPOIMENTOS_SAUDE_DA_MULHER,
  slug: "pos-nutricao-saude-da-mulher",
  modality: "presencial",
  startLabel: "15/05/2027",
  theme: "woman",
  labHighlight: LAB_MULHER,
  ctaImage: "/img/turma-evento-provisoria.jpg",
  tape: S.TAPE,
  rdConversionId: "Pós Nutrição em Saúde da Mulher - Presencial",
  coordinator: {
    name: "Profa. MSc. Bianca Maria Innocencio",
    role: "Coordenadora da pós",
    bio: [
      "Mestre em Ensino na Saúde pela UFF e palestrante em saúde da mulher",
      "Há mais de 14 anos com atendimento especializado em emagrecimento, fertilidade e saúde da mulher",
      "Especialista em Nutrição Clínica Funcional, com pós em Fitoterapia e em Gastronomia",
    ],
    photo: "/img/coord/bianca-innocencio.jpg",
  },
  facultyNote: S.FACULTY_NOTE,
  featuresGrid: true,
  clinic: S.clinicaEscola("mulheres em todas as fases da vida", undefined, undefined, LAB_MULHER),
  seo: {
    title: "Pós em Nutrição em Saúde da Mulher, Emagrecimento e Estética | NutMed",
    description:
      "Pós presencial 3 em 1 para nutricionistas no Centro do Rio, início em 15/05/2027: saúde da mulher, emagrecimento e estética, com prática na Clínica Escola. Reconhecida pelo MEC.",
  },
  og: {
    kicker: "Pós-graduação presencial",
    title: "Pós em Nutrição",
    highlight: "em Saúde da Mulher",
    footer: "Início 15/05/2027 · 3 em 1 · Reconhecida pelo MEC",
    image: "/img/og/saude-mulher-og.jpg",
  },
  featuresTitle: "Prática na Clínica Escola e docentes atuantes na área",
  cta: { pill: "Pós-graduação presencial", title: "Nutrição", highlight: "em Saúde da Mulher" },
  hero: {
    eyebrow: "Pós-graduação presencial",
    title: "Pós em Nutrição",
    highlight: "em Saúde da Mulher",
    subtitle:
      "Atenda a mulher em todas as fases da vida, da puberdade à menopausa, com emagrecimento e estética no mesmo curso, e prática com pacientes reais desde a pós.",
    chips: [
      { icon: "calendar", label: "Início 15/05/2027" },
      { icon: "clock", label: "Sábados quinzenais, 8h30 às 17h30" },
      { icon: "book", label: "460h de carga horária" },
      { icon: "pin", label: "Centro do Rio de Janeiro" },
    ],
    seals: ["Reconhecida pelo MEC"],
    image: "/img/saude-mulher-consulta.jpg",
    imageAlt: "Paciente sorrindo em consulta com a nutricionista no consultório",
  },
  stats: [
    { value: "3 em 1", label: "presencial, ao vivo e gravada" },
    { value: "460h", label: "de carga horária" },
    { value: "3 áreas", label: "saúde da mulher, emagrecimento e estética" },
    S.STAT_ALUNOS,
  ],
  topics: [
    "SOP e endometriose",
    "Fertilidade",
    "Climatério e menopausa",
    "Emagrecimento",
    "Microbiota",
    "Nutrição estética",
    "Pele, cabelo e unhas",
    "Fitoterapia",
    "Gastronomia funcional",
  ],
  audience: {
    title: "Para nutricionistas que querem se especializar no atendimento à mulher",
    intro:
      "Para nutricionistas que atendem ou querem atender mulheres no consultório, da adolescência ao climatério, unindo saúde hormonal, emagrecimento e estética.",
    bullets: [
      "Conduzir casos de SOP, endometriose, mioma, infertilidade e síndrome pré-menstrual",
      "Acompanhar a mulher no climatério e na menopausa, com cuidado da saúde óssea e da tireoide",
      "Planejar o emagrecimento com base em microbiota, fisiologia endócrina e comportamento",
      "Usar a nutrição a favor da pele, do cabelo e das unhas, com nutricosméticos e fitoterapia",
      "Atender mulheres reais na Clínica Escola, com supervisão de docente",
    ],
  },
  hook: {
    icon: "venus",
    kicker: "Saúde hormonal · emagrecimento · estética",
    title: "Uma pós para cuidar da mulher por inteiro",
    text: "Do ciclo menstrual à menopausa, do emagrecimento à saúde da pele, a pós une as três áreas que mais chegam ao consultório, com base em evidência e na rotina de quem atende. Na sede da NutMed, com atendimento na Clínica Escola e aulas práticas no Laboratório de Técnica Dietética.",
    stat: { value: "460h", label: "em encontros quinzenais" },
  },
  modules: {
    title: "O que você vai aprender",
    intro: "Saúde da mulher, emagrecimento e estética em seis grandes eixos. A grade completa você recebe da nossa equipe.",
    groups: [
      {
        icon: "dna",
        title: "Bases e avaliação",
        summary: "Bioquímica, fisiologia reprodutiva e avaliação nutricional da mulher.",
        items: [
          "Bioquímica de macro e micronutrientes",
          "Fisiologia reprodutiva, microbioma e fisiologia endócrina",
          "Antropometria, bioimpedância e exames laboratoriais",
        ],
      },
      {
        icon: "venus",
        title: "Saúde da mulher",
        summary: "Da puberdade à menopausa, com as condições mais comuns no consultório.",
        items: [
          "SOP, endometriose, mioma, candidíase e infecção urinária",
          "Infertilidade, trombofilia e síndrome pré-menstrual",
          "Climatério, menopausa, tireoide e saúde óssea",
        ],
      },
      {
        icon: "pulse",
        title: "Emagrecimento",
        summary: "Obesidade, microbiota, comportamento e cirurgia bariátrica.",
        items: [
          "Microbiota intestinal e obesidade",
          "Alterações emocionais e transtornos alimentares",
          "Nutrição na cirurgia bariátrica e na cirurgia plástica",
        ],
      },
      {
        icon: "star",
        title: "Nutrição estética",
        summary: "Pele, cabelo e unhas, com nutricosméticos e nutracêuticos.",
        items: [
          "Envelhecimento cutâneo, fotoproteção e nutricosméticos",
          "Celulite, estrias e gordura localizada",
          "Queda de cabelo, unhas, acne, rosácea e dermatoses",
        ],
      },
      {
        icon: "leaf",
        title: "Estratégias e estilo de vida",
        summary: "Fitoterapia, gastronomia, cronutrição e alimentação plant based.",
        items: [
          "Fitoterapia aplicada à estética e à saúde da mulher",
          "Cronutrição, longevidade, plant based e tríade da mulher atleta",
          "Gastronomia aplicada ao público feminino, no laboratório",
        ],
      },
      {
        icon: "clinic",
        title: "Consultório e carreira",
        summary: "Prescrição, montagem de consultório, marketing e prática supervisionada.",
        items: [
          "Prescrição e planejamento nutricional em saúde da mulher, emagrecimento e estética",
          "Montagem de consultório, marketing digital e empreendedorismo",
          "Prática ambulatorial na Clínica Escola NutMed",
        ],
      },
    ],
  },
  features: [
    {
      icon: "users",
      title: "Docentes atuantes na área",
      text: "Mestres e doutores pela UFRJ, UERJ, UFF e USP, com atuação em consultório, obesidade, cirurgia bariátrica e nutrição estética.",
    },
    S.TRES_EM_UM,
    S.NUTRIPAPO,
    S.MATERIAL_PRESENCIAL,
  ],
  modes: S.MODES_PRESENCIAL,
  pendingNotes: [
    "Confirmar a carga horária presencial (o site diz 460h)",
  ],
};
