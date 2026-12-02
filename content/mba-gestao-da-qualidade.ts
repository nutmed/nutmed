import type { Course } from "./types";
import * as S from "./shared";

// Fonte: nutmed.com.br/cursos/mba-gestao-da-qualidade-e-seguranca-de-alimentos/ ("MBA Gestão da Qualidade e Segurança
// de Alimentos EAD"), lida em 02/12/2026. A equipe chama de "MBA em Gestão e Controle de Qualidade".
// Curso SÓ EAD (confirmado pela NutMed em 12/2026): uma única LP, sem versão presencial e sem página de escolha.
// Coordenação: Profa. Dra. Marta Moeckel Amaral (indicada como coordenadora na página do curso).

const NAME = { title: "MBA em Gestão da Qualidade", highlight: "e Segurança de Alimentos" };

export const mbaGestaoDaQualidade: Course = {
  slug: "mba-gestao-da-qualidade",
  modality: "ead",
  program: "mba",
  theme: "quality",
  ctaImage: "/img/turma-evento-provisoria.jpg",
  tape: S.TAPE,
  rdConversionId: "MBA Gestão da Qualidade e Segurança de Alimentos - EAD",
  coordinator: {
    name: "Profa. Dra. Marta Moeckel Amaral",
    role: "Coordenadora do MBA",
    bio: [
      "Coordenadora do Serviço de Nutrição e Dietética do Instituto de Psiquiatria da UFRJ e consultora em alimentação coletiva",
      "Doutora pela UFRJ e mestre em Engenharia de Produção pela COPPE/UFRJ",
      "Especialista em Qualidade de Alimentos e em Alimentação Coletiva (ASBRAN), ex-presidente do CRN-4",
    ],
    photo: "/img/coord/marta-moeckel.jpg",
  },
  facultyNote:
    "Além da coordenadora, o MBA conta com nutricionistas, engenheiros e tecnólogos de alimentos, mestres e doutores pela UFRJ, UFRRJ, UERJ, UFMG e Embrapa, com atuação em qualidade, indústria e vigilância.",
  featuresGrid: true,
  seo: {
    title: "MBA EAD em Gestão da Qualidade e Segurança de Alimentos | NutMed",
    description:
      "MBA EAD para nutricionistas e profissionais de alimentos: APPCC, boas práticas, legislação, controle de qualidade e auditoria. 490h. Reconhecido pelo MEC.",
  },
  og: {
    kicker: "MBA EAD",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "APPCC · EAD · 490h · Reconhecido pelo MEC",
    image: "/img/og/mba-qualidade-og.jpg",
  },
  badge: { ring: "MBA EAD • QUALIDADE DE ALIMENTOS • NUTMED •", strong: "No seu", text: "ritmo", label: "MBA EAD, no seu ritmo" },
  featuresTitle: "Flexibilidade com docentes da indústria e da pesquisa",
  cta: { pill: "MBA EAD", title: "Gestão da Qualidade", highlight: "e Segurança de Alimentos" },
  hero: {
    eyebrow: "MBA EAD",
    modality: S.MODALITY_EAD,
    ...NAME,
    subtitle:
      "Do APPCC ao laudo de laboratório: aprenda a garantir a qualidade e a segurança dos alimentos em UAN, indústria, consultoria e vigilância. EAD, no seu ritmo.",
    chips: [...S.EAD_CHIPS, { icon: "shield", label: "APPCC, boas práticas e legislação" }],
    seals: ["Reconhecido pelo MEC"],
    image: "/img/mba-qualidade-capa.jpg",
    imageAlt: "Profissional de jaleco com tablet conferindo a produção em uma fábrica de alimentos",
  },
  stats: [
    { value: "EAD", label: "no seu ritmo, de onde estiver" },
    { value: "490h", label: "de carga horária" },
    { value: "MAPA", label: "e ANVISA na prática" },
    S.STAT_ALUNOS,
  ],
  topics: [
    "APPCC",
    "Boas práticas",
    "Microbiologia",
    "Rotulagem",
    "Rastreabilidade e recall",
    "Controle de alergênicos",
    "Legislação MAPA e ANVISA",
    "Análise sensorial",
    "Cultura de segurança",
  ],
  audience: {
    title: "Para quem quer ser referência em qualidade e segurança de alimentos",
    intro:
      "Para nutricionistas e outros profissionais de nível superior que atuam em alimentação coletiva, indústria, consultoria ou vigilância e querem assumir a gestão da qualidade.",
    bullets: [
      "Implantar e auditar sistemas de garantia da qualidade, como APPCC e boas práticas",
      "Entender a microbiologia, as contaminações e as doenças transmitidas por alimentos",
      "Interpretar laudos microbiológicos e físico-químicos e aplicar a legislação do MAPA e da ANVISA",
      "Cuidar de rotulagem, rastreabilidade, recall e controle de alergênicos",
      "Capacitar equipes e criar uma cultura de segurança de alimentos",
      "Estudar de onde estiver, com tira-dúvidas com os docentes pelo chat",
    ],
  },
  hook: {
    icon: "shield",
    kicker: "Qualidade · segurança · legislação",
    title: "Alimento seguro não acontece por acaso",
    text: "Cada etapa, do fornecedor ao prato, precisa de controle. O MBA une ciência dos alimentos, legislação e gestão para você garantir qualidade em UAN, indústria e serviços de alimentação, e liderar equipes com cultura de segurança. Tudo em EAD, com aulas disponíveis 24 horas.",
    stat: { value: "490h", label: "de carga horária" },
  },
  modules: {
    title: "O que você vai aprender",
    intro: "Qualidade e segurança de alimentos em seis grandes eixos. A grade completa você recebe da nossa equipe.",
    groups: [
      {
        icon: "chart",
        title: "Gestão da produção",
        summary: "Modelos de gestão, processos e melhoria contínua.",
        items: [
          "Bases e modelos de gestão e planejamento estratégico",
          "Gestão por processos e ferramentas de melhoria",
          "Gestão de estoques, armazenagem e capacitação de pessoas",
        ],
      },
      {
        icon: "lab",
        title: "Ciência e tecnologia de alimentos",
        summary: "Do ingrediente ao produto, com processamento e conservação.",
        items: [
          "Tópicos especiais em ciência dos alimentos (classificação NOVA, PANCs, óleos e gorduras)",
          "Processamento, conservação, aditivos e embalagens",
          "Técnica dietética, gastronomia e métodos de transformação dos alimentos",
        ],
      },
      {
        icon: "pulse",
        title: "Contaminação e microbiologia",
        summary: "O que altera o alimento e como evitar.",
        items: [
          "Microbiologia e toxicologia de alimentos",
          "Doenças transmitidas por alimentos",
          "Alterações dos alimentos e suas causas",
        ],
      },
      {
        icon: "shield",
        title: "Segurança dos alimentos",
        summary: "Sistemas de garantia, do APPCC ao recall.",
        items: [
          "Sistemas de garantia da segurança e APPCC",
          "Rastreabilidade, recall e rotulagem de alimentos embalados",
          "Fraude e defesa de alimentos e controle de alergênicos",
        ],
      },
      {
        icon: "check",
        title: "Controle da qualidade",
        summary: "Inspeção, legislação, laudos e análise sensorial.",
        items: [
          "Inspeção e vigilância sanitária (MAPA e ANVISA) e padrões de identidade",
          "Interpretação de laudos microbiológicos e físico-químicos, metrologia e estatística",
          "Formulação de produtos e análise sensorial de alimentos e bebidas",
        ],
      },
      {
        icon: "leaf",
        title: "Cultura de segurança e sustentabilidade",
        summary: "Pessoas, sistema de gestão e meio ambiente.",
        items: [
          "Sistema de gestão da qualidade e segurança",
          "Cultura de segurança de alimentos e capacitação de equipes",
          "Sustentabilidade e controle de resíduos e contaminantes",
        ],
      },
    ],
  },
  features: [
    {
      icon: "users",
      title: "Docentes da indústria e da pesquisa",
      text: "Mestres e doutores em ciência e tecnologia de alimentos, com experiência em indústria, UAN, análise sensorial e gestão da qualidade.",
    },
    S.ONLINE_RITMO,
    S.NUTRIPAPO,
    S.MATERIAL_EAD,
  ],
  modes: S.MODES_EAD,
  pendingNotes: [
    "Nome usado no site: MBA Gestão da Qualidade e Segurança de Alimentos (a equipe chama de MBA em Gestão e Controle de Qualidade)",
  ],
};
