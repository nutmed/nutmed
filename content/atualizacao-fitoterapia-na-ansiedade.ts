import { atualizacaoOnline, FERNANDA_NEVES } from "./atualizacao-shared";

// Fonte: nutmed.com.br/cursos/modulacao-fitoterapica-na-ansiedade/ ("Modulação Fitoterápica na Ansiedade", seminário
// com certificado), lida em 07/12/2026. O site não lista o conteúdo programático: os blocos abaixo saem do texto do curso.
export const atualizacaoFitoterapiaNaAnsiedade = atualizacaoOnline({
  slug: "atualizacao-fitoterapia-na-ansiedade",
  theme: "herbs",
  rd: "Atualização Modulação Fitoterápica na Ansiedade",
  title: "Modulação Fitoterápica na",
  highlight: "Ansiedade",
  short: { title: "Fitoterapia na", highlight: "Ansiedade" },
  seoTitle: "Modulação Fitoterápica na Ansiedade",
  seoDescription:
    "Seminário online para nutricionistas: fitoterápicos e adaptógenos no cuidado da ansiedade, como camomila, melissa, rhodiola e ashwagandha.",
  ogFooter: "Plantas calmantes e adaptógenos · Aulas gravadas",
  subtitle:
    "Como os fitoterápicos e os adaptógenos podem ajudar pacientes com ansiedade, das plantas calmantes às que ajudam o corpo a lidar com o estresse.",
  chip: { icon: "leaf", label: "Seminário com certificado" },
  image: "/img/atualizacao-ansiedade-capa.jpg",
  imageAlt: "Mulher tranquila segurando uma xícara de chá",
  ogImage: "/img/og/ansiedade-og.jpg",
  teacher: FERNANDA_NEVES,
  stats: [
    { value: "Seminário", label: "curto, com certificado" },
    { value: "100%", label: "online, com aulas gravadas" },
    { value: "Mestre", label: "professora coordenadora de pós" },
  ],
  topics: ["Ansiedade", "Camomila", "Melissa", "Rhodiola", "Ashwagandha", "Adaptógenos", "Sono", "Estresse"],
  audience: {
    title: "Para nutricionistas que atendem pacientes com ansiedade",
    intro:
      "Para nutricionistas e estudantes de nutrição que recebem pacientes ansiosos no consultório e querem incluir a fitoterapia no cuidado.",
    bullets: [
      "Conhecer as plantas mais estudadas para a ansiedade",
      "Entender como agem os fitoterápicos calmantes",
      "Usar adaptógenos para ajudar o corpo a lidar com o estresse",
      "Incluir a fitoterapia na conduta com segurança",
    ],
  },
  hook: {
    icon: "leaf",
    kicker: "Calmantes · adaptógenos · sono",
    title: "Uma abordagem natural e com base em estudos",
    text: "A ansiedade afeta o bem-estar e a qualidade de vida de muitos pacientes. O seminário mostra os fitoterápicos mais estudados e como podem aliviar sintomas como parte da conduta nutricional.",
    stat: { value: "4", label: "plantas em destaque" },
  },
  modulesIntro: "Um seminário direto ao ponto. O programa completo você recebe da nossa equipe.",
  modules: [
    { icon: "pulse", title: "Ansiedade e nutrição", summary: "O impacto da ansiedade no bem-estar e onde a fitoterapia entra.", items: [] },
    { icon: "leaf", title: "Plantas calmantes", summary: "Camomila e melissa: ação calmante e efeitos no sono.", items: [] },
    { icon: "bolt", title: "Adaptógenos", summary: "Rhodiola e ashwagandha para ajudar o corpo a lidar com o estresse.", items: [] },
  ],
  featuresTitle: "Fitoterapia para a ansiedade, na prática",
  features: [
    { icon: "leaf", title: "Plantas estudadas", text: "Foco nos fitoterápicos com mais estudos para a ansiedade." },
    { icon: "badge", title: "Professora coordenadora", text: "Coordenadora da pós em Precisão Funcional e Fitoterapia da NutMed." },
  ],
  pendingNotes: ["O site não traz o conteúdo programático: confirmar os blocos com a NutMed"],
});
