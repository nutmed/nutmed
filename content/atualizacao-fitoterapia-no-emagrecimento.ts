import { atualizacaoOnline, FERNANDA_NEVES } from "./atualizacao-shared";

// Fonte: nutmed.com.br/cursos/fitoterapia-aplicada-ao-emagrecimento/ ("Fitoterapia Aplicada ao Emagrecimento"), lida em 07/12/2026.
export const atualizacaoFitoterapiaNoEmagrecimento = atualizacaoOnline({
  slug: "atualizacao-fitoterapia-no-emagrecimento",
  theme: "herbs",
  rd: "Atualização Fitoterapia Aplicada ao Emagrecimento",
  title: "Fitoterapia Aplicada ao",
  highlight: "Emagrecimento",
  seoTitle: "Fitoterapia Aplicada ao Emagrecimento",
  seoDescription:
    "Curso online para nutricionistas: fitoterápicos no emagrecimento, da compulsão alimentar à resistência à insulina, inflamação e termogênese.",
  ogFooter: "Fitoterápicos na prática clínica · Aulas gravadas",
  subtitle:
    "Os fitoterápicos que ajudam no emagrecimento e quando usar cada um: compulsão alimentar, inflamação, resistência à insulina e termogênese.",
  chip: { icon: "leaf", label: "Fitoterapia clínica" },
  image: "/img/atualizacao-fitoterapia-emagrecimento-capa.jpg",
  imageAlt: "Ervas secas e chás em colheres de madeira",
  ogImage: "/img/og/fitoterapia-emagrecimento-og.jpg",
  teacher: FERNANDA_NEVES,
  stats: [
    { value: "4", label: "alvos dos fitoterápicos" },
    { value: "100%", label: "online, com aulas gravadas" },
    { value: "Mestre", label: "professora coordenadora de pós" },
  ],
  topics: ["Tecido adiposo", "Compulsão alimentar", "Inflamação", "Estresse oxidativo", "Resistência à insulina", "Termogênese", "Biogênese mitocondrial"],
  audience: {
    title: "Para nutricionistas que querem usar a fitoterapia no emagrecimento",
    intro:
      "Para nutricionistas e estudantes de nutrição que atendem pacientes que querem emagrecer e buscam incluir fitoterápicos na conduta com segurança.",
    bullets: [
      "Entender o tecido adiposo como alvo da intervenção fitoterápica",
      "Escolher fitoterápicos para compulsão alimentar e controle da fome",
      "Usar plantas que modulam inflamação, estresse oxidativo e resistência à insulina",
      "Conhecer os fitoterápicos que atuam na termogênese",
    ],
  },
  hook: {
    icon: "leaf",
    kicker: "Plantas · metabolismo · conduta",
    title: "A planta certa para cada alvo do emagrecimento",
    text: "O excesso de gordura corporal tem uma dimensão metabólica e sistêmica. O curso parte dessa fisiologia para mostrar quais fitoterápicos ajudam em cada ponto, da compulsão à termogênese.",
    stat: { value: "4", label: "alvos: compulsão, inflamação, insulina e termogênese" },
  },
  modulesIntro: "Da fisiologia do tecido adiposo aos fitoterápicos por alvo. O programa completo você recebe da nossa equipe.",
  modules: [
    { icon: "pulse", title: "Tecido adiposo", summary: "Características fisiológicas e metabólicas importantes para a intervenção fitoterápica.", items: [] },
    { icon: "chart", title: "Excesso de gordura", summary: "A dimensão metabólica e sistêmica para traçar as estratégias.", items: [] },
    { icon: "heart", title: "Compulsão alimentar", summary: "Fitoterápicos que ajudam a modular a compulsão.", items: [] },
    { icon: "shield", title: "Inflamação e insulina", summary: "Plantas para inflamação, estresse oxidativo e resistência à insulina.", items: [] },
    { icon: "bolt", title: "Termogênese", summary: "Fitoterápicos ligados à termogênese e à biogênese mitocondrial.", items: [] },
  ],
  featuresTitle: "Fitoterapia com base na fisiologia",
  features: [
    { icon: "leaf", title: "Por objetivo", text: "Fitoterápicos organizados por alvo, para facilitar a escolha no consultório." },
    { icon: "badge", title: "Professora coordenadora", text: "Coordenadora da pós em Precisão Funcional e Fitoterapia da NutMed." },
  ],
});
