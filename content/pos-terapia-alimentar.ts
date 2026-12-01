import type { Course } from "./types";
import * as S from "./shared";

// Fonte: nutmed.com.br/cursos/pos-graduacao-em-terapia-alimentar-2024/ ("Pós-graduação em Terapia Alimentar"),
// lida em 01/12/2026. Curso SÓ presencial 3 em 1 (confirmado pela NutMed em 12/2026): uma única LP, sem versão EAD
// e sem página de escolha.

const LAB_TERAPIA = "Aulas práticas de culinária terapêutica no Laboratório de Técnica Dietética";

export const posTerapiaAlimentar: Course = {
  slug: "pos-terapia-alimentar",
  modality: "presencial",
  theme: "feeding",
  labHighlight: LAB_TERAPIA,
  ctaImage: "/img/turma-evento-provisoria.jpg",
  tape: S.TAPE,
  rdConversionId: "Pós Terapia Alimentar - Presencial",
  coordinator: {
    name: "Profa. Dra. Mariana Catta-Preta",
    role: "Coordenadora da pós",
    bio: [
      "Nutricionista clínica há 20 anos, mestre em Morfologia e doutora em Ciências pela UERJ",
      "Capacitada em dificuldades alimentares e TEA",
      "Fundadora do Espaço Inova, dedicado à terapia alimentar",
    ],
    photo: "/img/coord/mariana-catta-preta.jpg",
  },
  facultyNote: S.FACULTY_NOTE,
  featuresGrid: true,
  clinic: S.clinicaEscola("crianças com dificuldades alimentares e suas famílias", undefined, "pediatria", LAB_TERAPIA),
  seo: {
    title: "Pós-graduação em Terapia Alimentar | NutMed",
    description:
      "Pós presencial 3 em 1 para nutricionistas no Rio: seletividade e dificuldades alimentares na infância, com prática na Clínica Escola. Reconhecida pelo MEC.",
  },
  og: {
    kicker: "Pós-graduação presencial",
    title: "Pós em",
    highlight: "Terapia Alimentar",
    footer: "Seletividade alimentar · Presencial 3 em 1 · Reconhecida pelo MEC",
    image: "/img/og/terapia-alimentar-og.jpg",
  },
  featuresTitle: "Prática na Clínica Escola e docentes de várias áreas",
  cta: { pill: "Pós-graduação presencial", title: "Pós em", highlight: "Terapia Alimentar" },
  hero: {
    eyebrow: "Pós-graduação presencial",
    title: "Pós em",
    highlight: "Terapia Alimentar",
    subtitle:
      "Aprenda a avaliar e conduzir a seletividade e as dificuldades alimentares na infância, do perfil sensorial à cozinha terapêutica, com prática com pacientes reais desde a pós.",
    chips: [
      { icon: "clock", label: "Sábados ou quintas, quinzenais" },
      { icon: "book", label: "460h de carga horária" },
      { icon: "pin", label: "Centro do Rio de Janeiro" },
      { icon: "clinic", label: "Prática na Clínica Escola" },
    ],
    seals: ["Reconhecida pelo MEC"],
    image: "/img/terapia-alimentar-capa.jpg",
    imageAlt: "Nutricionista mostrando uma maçã e uma laranja para um menino",
  },
  stats: [
    { value: "3 em 1", label: "presencial, ao vivo e gravada" },
    { value: "460h", label: "de carga horária" },
    { value: "4 áreas", label: "de atuação na equipe docente" },
    S.STAT_ALUNOS,
  ],
  topics: [
    "Seletividade alimentar",
    "TARE",
    "Autismo (TEA)",
    "Integração sensorial",
    "Motricidade oral",
    "Manejo comportamental",
    "Food chaining",
    "Culinária terapêutica",
    "Orientação aos pais",
  ],
  audience: {
    title: "Para nutricionistas que querem atender crianças com dificuldades alimentares",
    intro:
      "Para nutricionistas que recebem no consultório crianças que comem pouco, recusam grupos inteiros de alimentos ou têm autismo e outros transtornos do neurodesenvolvimento, e querem um caminho claro de avaliação e tratamento.",
    bullets: [
      "Diferenciar seletividade, TARE e outras dificuldades alimentares",
      "Avaliar o perfil sensorial e a motricidade oral e entender como afetam a alimentação",
      "Planejar sessões de terapia alimentar com food chaining e técnicas de manejo comportamental",
      "Adaptar receitas e texturas na cozinha para uso terapêutico",
      "Orientar pais e cuidadores e atender crianças reais na Clínica Escola, com supervisão de docente",
    ],
  },
  hook: {
    icon: "apple",
    kicker: "Seletividade · sensorial · comportamento · cozinha",
    title: "Uma pós para quem quer ajudar a criança a comer melhor",
    text: "A dificuldade alimentar raramente tem uma causa só. Por isso a pós reúne nutrição, fonoaudiologia, terapia ocupacional e gastronomia para olhar a criança por inteiro, do desenvolvimento ao comportamento da família. Na sede da NutMed, com atendimento na Clínica Escola e aulas práticas de culinária terapêutica no Laboratório de Técnica Dietética.",
    stat: { value: "460h", label: "em encontros quinzenais" },
  },
  modules: {
    title: "O que você vai aprender",
    intro: "Terapia alimentar da avaliação à sessão prática, em seis grandes eixos. A grade completa você recebe da nossa equipe.",
    groups: [
      {
        icon: "check",
        title: "Dificuldades alimentares",
        summary: "Definição, prevalência e diagnóstico diferencial.",
        items: [
          "Seletividade e dificuldades alimentares: definição e epidemiologia",
          "Diagnóstico diferencial para TARE",
          "Desenvolvimento do trato gastrointestinal, alergias alimentares e constipação",
        ],
      },
      {
        icon: "users",
        title: "Desenvolvimento infantil",
        summary: "Desenvolvimento típico e atípico e transtornos do neurodesenvolvimento.",
        items: [
          "Desenvolvimento infantil típico e atípico",
          "Autismo (TEA) e outros transtornos do neurodesenvolvimento",
          "Tratamento farmacológico e sua influência na seletividade",
        ],
      },
      {
        icon: "pulse",
        title: "Sensorial e motricidade oral",
        summary: "Como os sentidos e a boca influenciam o que a criança aceita comer.",
        items: [
          "Perfil sensorial, processamento e integração sensorial",
          "Desenvolvimento motor oral, mastigação e percepções intraorais",
          "Avaliação clínica e teste de sensibilidade",
        ],
      },
      {
        icon: "chat",
        title: "Comportamento e família",
        summary: "Manejo comportamental e o papel dos pais na mesa.",
        items: [
          "Comportamento infantil e técnicas de manejo comportamental",
          "Relação emocional, crenças e práticas parentais",
          "Orientação aos pais e cuidadores",
        ],
      },
      {
        icon: "lab",
        title: "Cozinha terapêutica",
        summary: "Técnica culinária a serviço da terapia, no laboratório.",
        items: [
          "Bases técnicas de cozinha",
          "Substituição de ingredientes e adaptação de texturas",
          "Desenvolvimento de produtos e cardápios para fins terapêuticos",
        ],
      },
      {
        icon: "clinic",
        title: "Sessão terapêutica e consultório",
        summary: "Do planejamento da sessão à estrutura do consultório.",
        items: [
          "Food chaining e get permission, da teoria à prática",
          "Planejamento e organização da sessão de terapia alimentar",
          "Estruturação do consultório e prática na Clínica Escola NutMed",
        ],
      },
    ],
  },
  features: [
    {
      icon: "users",
      title: "Equipe multidisciplinar",
      text: "Nutricionistas, fonoaudióloga, terapeuta ocupacional e gastrônomo, todos atuantes em terapia alimentar e desenvolvimento infantil.",
    },
    S.TRES_EM_UM,
    S.NUTRIPAPO,
    S.MATERIAL_PRESENCIAL,
  ],
  modes: S.MODES_PRESENCIAL,
  pendingNotes: [
    "Confirmar os dias da turma (o site cita sábados e uma turma de quintas, quinzenais) e a carga horária de 460h",
  ],
};
