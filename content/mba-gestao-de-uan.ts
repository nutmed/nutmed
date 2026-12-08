import type { Course } from "./types";
import * as S from "./shared";

// Fonte: nutmed.com.br/cursos/mba-em-gestao-de-negocios-de-alimentacao-e-nutricao/ ("MBA em Gestão de Negócios de
// Alimentação e Nutrição – EAD"), lida em 01/12/2026. A equipe chama de "MBA em Gestão de UAN".
// Curso SÓ EAD (confirmado pela NutMed em 12/2026): uma única LP, sem versão presencial e sem página de escolha.
// Coordenação: Profa. Marta Moeckel Amaral, a mesma do MBA de Qualidade (confirmado pela NutMED em 08/12/2026).

const NAME = { title: "MBA em Gestão de Negócios", highlight: "de Alimentação e Nutrição" };

export const mbaGestaoDeUan: Course = {
  slug: "mba-gestao-de-uan",
  modality: "ead",
  program: "mba",
  theme: "management",
  badgePosition: "bottom",
  ctaImage: "/img/turma-evento-provisoria.jpg",
  tape: S.TAPE,
  rdConversionId: "MBA Gestão de Negócios de Alimentação e Nutrição - EAD",
  coordinator: {
    name: "Profa. Dra. Marta Moeckel Amaral",
    role: "Coordenadora do MBA",
    bio: [
      "Coordenadora do Serviço de Nutrição e Dietética do Instituto de Psiquiatria da UFRJ e consultora em alimentação coletiva",
      "Doutora pela UFRJ e mestre em Engenharia de Produção pela COPPE/UFRJ",
      "Especialista em Alimentação Coletiva (ASBRAN) e em Qualidade de Alimentos, ex-presidente do CRN-4",
    ],
    photo: "/img/coord/marta-moeckel.jpg",
  },
  facultyNote:
    "Além da coordenadora, o MBA conta com nutricionistas, administradores e economistas com experiência em alimentação coletiva, qualidade, gestão e finanças.",
  featuresGrid: true,
  seo: {
    title: "MBA EAD em Gestão de Negócios de Alimentação e Nutrição | NutMed",
    description:
      "MBA EAD para nutricionistas que atuam em UAN e alimentação coletiva: gestão, custos, pessoas e qualidade. 490h. Reconhecido pelo MEC.",
  },
  og: {
    kicker: "MBA EAD",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "Gestão de UAN · EAD · 490h · Reconhecido pelo MEC",
    image: "/img/og/mba-uan-og.jpg",
  },
  badge: { ring: "MBA EAD • GESTÃO DE UAN • NUTMED •", strong: "No seu", text: "ritmo", label: "MBA EAD, no seu ritmo" },
  featuresTitle: "Flexibilidade com docentes que vivem a gestão",
  cta: { pill: "MBA EAD", title: "Gestão de Negócios", highlight: "de Alimentação e Nutrição" },
  hero: {
    eyebrow: "MBA EAD",
    modality: S.MODALITY_EAD,
    ...NAME,
    subtitle:
      "Gerencie a UAN como um negócio: cardápio, compras, custos, equipe e qualidade, para restaurantes, hospitais, escolas, hotéis e indústria. EAD, no seu ritmo.",
    chips: [...S.EAD_CHIPS, { icon: "chart", label: "12 disciplinas de gestão" }],
    seals: ["Reconhecido pelo MEC"],
    image: "/img/mba-uan-capa.jpg",
    imageAlt: "Gestora de cozinha uniformizada conferindo o planejamento no tablet",
  },
  stats: [
    { value: "EAD", label: "no seu ritmo, de onde estiver" },
    { value: "490h", label: "de carga horária" },
    { value: "12", label: "disciplinas de gestão" },
    S.STAT_ALUNOS,
  ],
  topics: [
    "Alimentação coletiva",
    "PAT e PNAE",
    "Plano de negócios",
    "Custos e preços",
    "Compras e estoque",
    "Gestão de pessoas",
    "Liderança",
    "Qualidade e boas práticas",
    "Sustentabilidade",
  ],
  audience: {
    title: "Para nutricionistas que querem liderar serviços de alimentação",
    intro:
      "Para nutricionistas e outros profissionais de nível superior que trabalham com alimentação coletiva e querem assumir a gestão de UAN, restaurantes, cozinhas hospitalares, escolas e indústria.",
    bullets: [
      "Planejar a UAN com plano de negócios, indicadores e planejamento estratégico",
      "Controlar custos, montar fichas técnicas e formar preços com segurança",
      "Organizar compras, estoque e logística de suprimentos",
      "Liderar equipes, com gestão de pessoas e saúde e segurança no trabalho",
      "Implantar ferramentas de qualidade e práticas sustentáveis na produção de refeições",
      "Estudar de onde estiver, com tira-dúvidas com os docentes pelo chat",
    ],
  },
  hook: {
    icon: "chart",
    kicker: "Gestão · custos · qualidade",
    title: "Do cardápio ao caixa, a UAN é um negócio",
    text: "O MBA prepara para a parte da alimentação coletiva que a graduação mal toca: administração, finanças, pessoas e qualidade, com foco em restaurantes, UAN hospitalares, escolas, hotéis e indústria. Tudo em EAD, com aulas disponíveis 24 horas.",
    stat: { value: "490h", label: "de carga horária" },
  },
  modules: {
    title: "O que você vai aprender",
    intro: "Gestão de serviços de alimentação em seis grandes eixos. A grade completa você recebe da nossa equipe.",
    groups: [
      {
        icon: "users",
        title: "Alimentação coletiva",
        summary: "Tendências, políticas públicas e planejamento de cardápios.",
        items: [
          "Histórico, conceito e tendências da alimentação coletiva",
          "PAT, PNAE, Guia Alimentar e boas práticas para restaurantes coletivos",
          "Planejamento de cardápios, técnica dietética e eventos",
        ],
      },
      {
        icon: "chart",
        title: "Gestão de negócios",
        summary: "Planejamento estratégico, plano de negócios e consultoria.",
        items: [
          "Teorias da administração e planejamento estratégico (BSC e SWOT)",
          "Plano de negócios e empreendedorismo",
          "Consultoria e assessoria em negócios de alimentação",
        ],
      },
      {
        icon: "check",
        title: "Suprimentos e logística",
        summary: "Compras, estoque e delivery sem desperdício.",
        items: [
          "Administração de materiais e logística de suprimentos",
          "Compras, controle de estoque, curva ABC e inventário",
          "Logística de delivery",
        ],
      },
      {
        icon: "file",
        title: "Custos e finanças",
        summary: "Ficha técnica, formação de preços e indicadores.",
        items: [
          "Custeamento e ficha técnica de preparação",
          "Mark up, ponto de equilíbrio e formação de preços",
          "Indicadores financeiros e noções de contabilidade",
        ],
      },
      {
        icon: "star",
        title: "Pessoas e liderança",
        summary: "Equipe, relações de trabalho e produtividade.",
        items: [
          "Gestão estratégica de pessoas e relações trabalhistas",
          "Saúde e segurança no trabalho em serviços de alimentação",
          "Liderança, gestão do tempo e produtividade",
        ],
      },
      {
        icon: "badge",
        title: "Qualidade e sustentabilidade",
        summary: "Ferramentas da qualidade, legislação e gestão ambiental.",
        items: [
          "Gestão e avaliação da qualidade, auditoria de fornecedores e legislação",
          "PDCA, 5S, 5W2H e outras ferramentas da qualidade",
          "Sustentabilidade, gestão ambiental e responsabilidade social na produção de refeições",
        ],
      },
    ],
  },
  features: [
    {
      icon: "users",
      title: "Docentes que vivem a gestão",
      text: "Nutricionistas, administradores e economistas formados pela UFRJ, COPPE, FGV e PUC-Rio, com atuação em UAN hospitalar, indústria e consultoria.",
    },
    S.ONLINE_RITMO,
    S.NUTRIPAPO,
    S.MATERIAL_EAD,
  ],
  modes: S.MODES_EAD,
  pendingNotes: [
    "Confirmar o nome do curso (site: MBA em Gestão de Negócios de Alimentação e Nutrição; equipe: MBA em Gestão de UAN)",
    "Confirmar quem coordena o MBA (o site não informa)",
  ],
};
