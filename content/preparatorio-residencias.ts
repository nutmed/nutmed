import type { Course, CourseChooser } from "./types";
import * as S from "./shared";
import { DEPOIMENTOS_PREPARATORIO } from "./testimonials";

// Fontes lidas em 07/12/2026:
// - Presencial: nutmed.com.br/cursos/preparatorio-presencial-residencia/ (modalidade 3 em 1, segundas e quartas
//   17h30-20h30, 5 meses, Rua da Quitanda 187) + carrossel do Instagram de 11/2026 (bônus e bolsa de 100%).
// - EAD: nutmed.com.br/cursos/preparatorio-online-residencias-completo/ ("Curso completo 2.7": 180h, acesso de 6 ou 12 meses).
// Curso livre (não é pós): sem selo do MEC, sem Clínica Escola e sem faixa do laboratório. Sem datas de turma nem preço.

const NAME = { title: "Preparatório para", highlight: "Concursos e Residências" };
const THEME = "exam" as const;
const IMAGE = "/img/preparatorio-capa.jpg";
const IMAGE_ALT = "Nutricionista sorrindo enquanto estuda e faz anotações em um caderno";
const OG_IMAGE = "/img/og/preparatorio-og.jpg";

const BADGE = {
  ring: "MAIOR ÍNDICE DE APROVAÇÃO • RESIDÊNCIAS RJ •",
  strong: "Desde",
  text: "2005",
  label: "Maior índice de aprovação em residências no RJ",
};

const audience: Course["audience"] = {
  title: "Para nutricionistas e estudantes de Nutrição que querem passar na residência",
  intro:
    "Para quem vai prestar residência em Nutrição ou concursos públicos e quer estudar com método, material completo e professores que conhecem as provas por dentro.",
  bullets: [
    "Revisar os conteúdos que mais caem, com os pontos de prova sinalizados",
    "Treinar com provas anteriores, gabaritos e simulados corrigidos pelos professores",
    "Organizar a rotina de estudos com técnicas de estudo eficiente",
    "Tirar dúvidas direto com professores mestres e doutores",
  ],
};

const modules: Course["modules"] = {
  title: "O que você vai estudar",
  intro: "Os conteúdos cobrados nas residências e nos concursos de Nutrição, com apostilas em formato de resumo da matéria.",
  groups: [
    {
      icon: "clinic",
      title: "Nutrição Clínica",
      summary: "Avaliação nutricional, terapia enteral e parenteral, paciente crítico e as principais doenças.",
      items: [],
    },
    {
      icon: "heart",
      title: "Materno-Infantil",
      summary: "Gestação, lactação, aleitamento, alimentação complementar, prematuros e crianças.",
      items: [],
    },
    {
      icon: "users",
      title: "SUS e Nutrição Social",
      summary: "Legislação do SUS, PNAN, Guia Alimentar e resoluções do CFN.",
      items: [],
    },
    {
      icon: "chart",
      title: "Alimentação Coletiva",
      summary: "Bônus: administração de UAN, técnica dietética e microbiologia.",
      items: [],
    },
    {
      icon: "book",
      title: "Português",
      summary: "Gramática, interpretação de texto e redação para as provas.",
      items: [],
    },
    {
      icon: "check",
      title: "Treino de prova",
      summary: "Provas anteriores com gabarito, mais de mil questões e técnicas de estudo.",
      items: [],
    },
  ],
};

const APOSTILAS_IMPRESSAS = {
  icon: "file",
  title: "Apostilas impressas",
  text: "Resumo da matéria em texto, com os pontos mais cobrados destacados, entregue no início de cada módulo e incluído no curso.",
} as const;

const APOSTILAS_EAD = {
  icon: "file",
  title: "Apostilas completas",
  text: "Cerca de 1.460 páginas em formato de resumo da matéria, com os pontos mais cobrados destacados. Digital ou impressa.",
} as const;

const TRES_EM_UM = {
  icon: "live",
  title: "Presencial, ao vivo ou gravada",
  text: "Assista na sede, ao vivo de casa ou depois, nas aulas gravadas, e reveja o conteúdo quando precisar.",
} as const;

const SEDE = {
  icon: "pin",
  title: "Sede no Centro do Rio",
  text: "Rua da Quitanda, perto do metrô Uruguaiana, do VLT e das Barcas, com aulas no fim da tarde.",
} as const;

const PROOF = [
  "Mais de 60 aprovações no ENARE (Exame Nacional de Residências) em 2025",
  "Maior índice de aprovação nas residências do RJ",
  "Preparando nutricionistas desde 2005",
  "Mais de 20 mil alunos formados",
  "Mais de 1.000 questões nas apostilas",
  "Professores mestres e doutores",
];

const PROVAS = {
  icon: "check",
  title: "Provas anteriores",
  text: "Provas de residências anteriores com gabarito e mais de mil questões para treinar.",
} as const;

const DUVIDAS = {
  icon: "chat",
  title: "Tira-dúvidas com professores",
  text: "Suporte direto com os professores, mestres e doutores com atuação em hospitais e programas de residência.",
} as const;

export const preparatorioResidenciasPresencial: Course = {
  testimonials: DEPOIMENTOS_PREPARATORIO,
  slug: "preparatorio-residencias-presencial",
  modality: "presencial",
  program: "preparatorio",
  theme: THEME,
  ctaImage: "/img/turma-evento-provisoria.jpg",
  tape: S.TAPE,
  rdConversionId: "Preparatório Concursos e Residências - Presencial",
  featuresGrid: true,
  badge: BADGE,
  seo: {
    title: "Preparatório Presencial para Concursos e Residências em Nutrição | NutMed",
    description:
      "Preparatório presencial 3 em 1 no Centro do Rio para residência em Nutrição e concursos: apostilas, simulados e provas anteriores.",
  },
  og: {
    kicker: "Preparatório presencial",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "Presencial 3 em 1 · Simulados · Desde 2005",
    image: OG_IMAGE,
  },
  featuresTitle: "Tudo o que você precisa para chegar à prova com segurança",
  cta: { pill: "Preparatório presencial", ...NAME },
  hero: {
    eyebrow: "Preparatório presencial",
    ...NAME,
    subtitle:
      "Prepare-se para a residência em Nutrição e para concursos com aulas na sede da NutMed, transmitidas ao vivo e gravadas, apostilas impressas e simulados corrigidos pelos professores.",
    chips: [
      { icon: "calendar", label: "Início em 29/03/2027 · 5 meses" },
      { icon: "clock", label: "Segundas e quartas, 17h30 às 20h30" },
      { icon: "pin", label: "Centro do Rio, perto do metrô" },
      { icon: "star", label: "Vale-bolsa 100% para 1º nos simulados" },
    ],
    seals: ["Certificado"],
    image: IMAGE,
    imageAlt: IMAGE_ALT,
  },
  stats: [
    { value: "3 em 1", label: "presencial, ao vivo e gravado" },
    { value: "1.000+", label: "questões nas apostilas" },
    { value: "60+", label: "aprovações no ENARE em 2025" },
    S.STAT_ALUNOS,
  ],
  topics: [...PROOF, "Simulados corrigidos pelos professores", "Vale-bolsa 100% para 1º nos simulados"],
  audience: { ...audience, bullets: [...audience.bullets, "Estudar na sede da NutMed, com transmissão ao vivo e acesso ao EAD para rever as aulas"] },
  hook: {
    icon: "star",
    kicker: "Desde 2005",
    title: "Professores que conhecem as provas por dentro",
    text: "As aulas são dadas por mestres e doutores com atuação em hospitais e em programas de residência do Rio. As apostilas são um resumo da matéria com os pontos mais cobrados sinalizados, e as aulas seguem a mesma lógica.",
    stat: { value: "5 meses", label: "de preparação, às segundas e quartas" },
  },
  modules,
  features: [APOSTILAS_IMPRESSAS, TRES_EM_UM, DUVIDAS, SEDE],
  prep: {
    headline: ["Sua vaga na", "residência ou no concurso público", "começa aqui"],
    apostilaNote: "Apostilas impressas, entregues no início de cada módulo e incluídas no curso",
    proof: [...PROOF, "Simulados corrigidos pelos professores", "Vale-bolsa 100% para 1º nos simulados"],
    steps: [
      { icon: "users", title: "Aula", text: "Na sede, ao vivo ou gravada: você escolhe como assistir e revê quando quiser." },
      { icon: "file", title: "Apostila", text: "Resumo da matéria impresso, com os pontos mais cobrados destacados." },
      { icon: "check", title: "Questões", text: "Provas anteriores com gabarito e mais de mil questões para fixar cada assunto." },
      { icon: "star", title: "Simulado", text: "Simulados corrigidos pelos professores para medir a sua evolução até a prova." },
    ],
    bonus: {
      label: "Vale-bolsa",
      big: "100%",
      title: "para 1º nos simulados, em um curso à escolha, inclusive pós",
      text: "Para todos os alunos matriculados",  // NutMED 08/12: os bônus valem para todos; só o vale-bolsa é para o 1º nos simulados
      items: [
        "Acesso ao mesmo curso em EAD para rever as aulas",
        "Provas de residências anteriores com gabarito",
        "Videoaula de técnicas de estudo",
        "Simulados corrigidos pelos professores",
      ],
    },
  },
  modes: S.MODES_PRESENCIAL,
  pendingNotes: [
    "Carga horária do presencial: o site diz 100h e o carrossel de 11/2026 diz 180h (não aparece na LP até confirmar)",
    "Tempo de acesso ao EAD bônus (o carrossel diz 6 meses)",
  ],
};

export const preparatorioResidenciasEad: Course = {
  testimonials: DEPOIMENTOS_PREPARATORIO,
  slug: "preparatorio-residencias-ead",
  modality: "ead",
  program: "preparatorio",
  theme: THEME,
  ctaImage: "/img/turma-evento-provisoria.jpg",
  tape: S.TAPE,
  rdConversionId: "Preparatório Concursos e Residências - EAD",
  featuresGrid: true,
  badge: BADGE,
  seo: {
    title: "Preparatório EAD para Concursos e Residências em Nutrição | NutMed",
    description:
      "Preparatório EAD para residência em Nutrição e concursos: 180h, apostilas completas, provas anteriores e tira-dúvidas com professores.",
  },
  og: {
    kicker: "Preparatório EAD",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "EAD · 180h · Desde 2005",
    image: OG_IMAGE,
  },
  featuresTitle: "Tudo o que você precisa para chegar à prova com segurança",
  cta: { pill: "Preparatório EAD", ...NAME },
  hero: {
    eyebrow: "Preparatório EAD",
    modality: S.MODALITY_EAD,
    ...NAME,
    subtitle:
      "Prepare-se para a residência em Nutrição e para concursos no seu ritmo, com videoaulas, apostilas completas, provas anteriores e tira-dúvidas com os professores.",
    chips: [
      { icon: "play", label: "Aulas disponíveis 24 horas" },
      { icon: "book", label: "180h de carga horária" },
      { icon: "globe", label: "Começa logo após a matrícula" },
      { icon: "file", label: "Apostila digital ou impressa" },
    ],
    seals: ["Certificado"],
    image: IMAGE,
    imageAlt: IMAGE_ALT,
  },
  stats: [
    { value: "180h", label: "de carga horária" },
    { value: "1.460", label: "páginas de apostila" },
    { value: "1.000+", label: "exercícios de provas anteriores" },
    S.STAT_ALUNOS,
  ],
  topics: [...PROOF, "Aulas disponíveis 24 horas", "Começa logo após a matrícula"],
  audience: { ...audience, bullets: [...audience.bullets, "Estudar de onde estiver, no horário que funciona para você"] },
  hook: {
    icon: "star",
    kicker: "Desde 2005 preparando para residências",
    title: "Estude o que mais cai, do jeito que mais aprova",
    text: "As apostilas são um resumo da matéria com os pontos mais cobrados sinalizados, e as aulas seguem a mesma lógica. Você ainda recebe provas anteriores com gabarito e uma videoaula de técnicas de estudo para organizar a rotina até o dia da prova.",
    stat: { value: "150h", label: "de videoaulas" },
  },
  modules,
  features: [APOSTILAS_EAD, PROVAS, DUVIDAS, { icon: "play", title: "EAD, no seu ritmo", text: "Plataforma da NutMed disponível 24 horas, com acesso de 6 ou 12 meses para estudar até a prova." }],
  prep: {
    headline: ["Sua vaga na", "residência ou no concurso público", "começa aqui"],
    apostilaNote: "Cerca de 1.460 páginas de apostila, em versão digital ou impressa",
    proof: [...PROOF, "Aulas disponíveis 24 horas", "Começa logo após a matrícula"],
    steps: [
      { icon: "play", title: "Videoaula", text: "150h de videoaulas na plataforma da NutMed, disponível 24 horas." },
      { icon: "file", title: "Apostila", text: "Cerca de 1.460 páginas de resumo da matéria, digital ou impressa." },
      { icon: "check", title: "Questões", text: "Mais de mil exercícios de provas anteriores, com gabarito." },
      { icon: "chat", title: "Tira-dúvidas", text: "Dúvidas respondidas direto pelos professores, mestres e doutores." },
    ],
    bonus: {
      label: "Bônus",
      big: "1.000+",
      title: "exercícios de provas anteriores com gabarito",
      text: "Treine com as provas que já caíram nas residências",
      items: [
        "Provas de residências anteriores com gabarito",
        "Videoaula de técnicas de estudo",
        "Módulo de Alimentação Coletiva",
        "Acesso de 6 ou 12 meses, até o dia da prova",
      ],
    },
  },
  modes: [
    { icon: "globe", title: "EAD" },
    { icon: "chat", title: "Tira-dúvidas" },
    { icon: "file", title: "Apostilas" },
  ],
  pendingNotes: ["Confirmar se o EAD também tem simulados corrigidos (o site só cita provas anteriores e exercícios)"],
};

export const preparatorioResidenciasEscolha: CourseChooser = {
  slug: "preparatorio-residencias",
  program: "preparatorio",
  theme: THEME,
  ...NAME,
  intro: "Escolha como você quer se preparar: presencial 3 em 1 no Centro do Rio ou EAD, no seu ritmo.",
  image: IMAGE,
  imageAlt: IMAGE_ALT,
  seo: {
    title: "Preparatório para Concursos e Residências em Nutrição | NutMed",
    description: "Preparatório para residência em Nutrição e concursos, presencial 3 em 1 no Rio ou EAD: apostilas, provas anteriores e simulados.",
  },
  og: {
    kicker: "Preparatório · presencial ou EAD",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "Presencial 3 em 1 ou EAD · Desde 2005",
    image: OG_IMAGE,
  },
  options: [preparatorioResidenciasPresencial, preparatorioResidenciasEad],
};
