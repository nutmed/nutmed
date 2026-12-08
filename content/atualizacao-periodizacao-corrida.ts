import type { Course } from "./types";
import * as S from "./shared";

// Fonte: nutmed.com.br/cursos/periodizacao-nutricional/ ("Periodização Nutricional na Prática do Atendimento ao
// Corredor de Curta Distância ao Ultramaratonista", lida em 07/12/2026) + pop-up do site enviado pela Juliana
// (aula presencial com transmissão ao vivo, aos sábados). Curso de ATUALIZAÇÃO presencial: mostra a data da
// próxima turma (pedido da NutMED, 2026-12-07) em startLabel. Sem preço e sem selo MEC.

export const atualizacaoPeriodizacaoCorrida: Course = {
  slug: "atualizacao-periodizacao-nutricional-corrida",
  program: "atualizacao",
  look: "light",
  modality: "presencial",
  theme: "sport",
  ctaImage: "/img/turma-evento-provisoria.jpg",
  tape: S.TAPE,
  rdConversionId: "Atualização Periodização Nutricional do Atleta de Corrida",
  startLabel: "Sábado, 27/02/2027", // próxima turma (planilha da NutMED, via Juliana 07/12/2026)
  coordinator: {
    name: "Dra. Letícia Penedo",
    role: "Professora do curso",
    bio: [
      "Nutricionista pela UFF e mestre em Neuroimunologia pela UFF",
      "Doutora em Ciência dos Alimentos pela UFRJ",
      "Pós-doutora em Ciência do Exercício pela UFF",
      "Especialista em Nutrição Esportiva Funcional e em Fitoterapia",
    ],
    photo: "/img/coord/leticia-penedo.jpg", // foto enviada pela NutMED (Drive, 08/12/2026)
  },
  featuresGrid: true,
  purchase: { price: "R$ 300", value: 300, note: "Presencial ou ao vivo · aula gravada por 30 dias", checkoutUrl: "https://nutmed.com.br/cursos/periodizacao-nutricional/" }, // página do produto no site (link enviado pela Juliana 07/12); a compra é feita lá
  seo: {
    title: "Periodização Nutricional do Atleta de Corrida | Curso de atualização | NutMed",
    description:
      "Atualização presencial para nutricionistas e estudantes de nutrição: periodização do corredor, da curta distância à ultra, com casos clínicos.",
  },
  og: {
    kicker: "Curso de atualização presencial",
    title: "Periodização Nutricional",
    highlight: "do Atleta de Corrida",
    footer: "Sábado, 27/02/2027 · Presencial ou ao vivo",
    image: "/img/og/periodizacao-corrida-og.jpg",
  },
  badge: {
    ring: "ATUALIZAÇÃO • CORRIDA • NUTMED •",
    strong: "Presencial",
    text: "ou ao vivo",
    label: "Aula presencial com transmissão ao vivo",
  },
  featuresTitle: "Um sábado inteiro dedicado ao corredor",
  cta: { pill: "Curso de atualização", title: "Periodização Nutricional", highlight: "do Atleta de Corrida", note: "Presencial ou ao vivo online" },
  hero: {
    eyebrow: "Curso de atualização",
    title: "Periodização Nutricional",
    highlight: "do Atleta de Corrida",
    subtitle:
      "Do corredor de curtas distâncias ao ultramaratonista: avaliação antropométrica, dietética e bioquímica, recursos ergogênicos e condutas personalizadas a partir de casos clínicos.",
    chips: [
      { icon: "users", label: "Para nutricionistas e estudantes de nutrição" },
      { icon: "calendar", label: "Sábado, das 8h30 às 17h30" },
      { icon: "pin", label: "Na sede, no Centro do Rio" },
      { icon: "live", label: "Ou ao vivo, online" },
      { icon: "play", label: "Aula gravada por 30 dias" },
    ],
    seals: [],
    image: "/img/atualizacao-periodizacao-corrida-capa.jpg",
    imagePosition: "50% 30%",
    imageAlt: "Corredora sorrindo na posição de largada em uma pista",
  },
  stats: [
    { value: "5 km", label: "à ultramaratona" },
    { value: "8h", label: "presencial ou ao vivo" },
    { value: "30 dias", label: "de acesso à aula gravada" },
    S.STAT_ALUNOS,
  ],
  topics: ["Corrida de rua", "Ultramaratona", "Periodização", "Antropometria", "Avaliação dietética", "Exames bioquímicos", "Ergogênicos", "Hidratação", "Casos clínicos"],
  audience: {
    title: "Para nutricionistas e estudantes de nutrição",
    intro:
      "A corrida cresceu muito depois da pandemia e, com ela, a procura por acompanhamento nutricional especializado. Para nutricionistas e estudantes de nutrição que querem atender esse público com segurança.",
    bullets: [
      "Fazer um rastreamento nutricional preciso do corredor",
      "Usar as metodologias atuais de avaliação antropométrica, dietética e bioquímica",
      "Conhecer as recomendações e os recursos ergogênicos disponíveis",
      "Montar condutas personalizadas para cada atleta, da curta distância ao ultramaratonista",
    ],
  },
  hook: {
    icon: "bolt",
    kicker: "Avaliação · periodização · conduta",
    title: "Cada distância pede uma estratégia",
    text: "Treino de 5 km e preparação para ultramaratona exigem planejamentos diferentes. O curso parte da avaliação completa do atleta para chegar a uma periodização nutricional individual, discutida em casos clínicos.",
    stat: { value: "5 km", label: "até o ultramaratonista, no mesmo curso" },
    scale: { steps: ["5 km", "10 km", "21 km", "42 km", "Ultra"], label: "Todas as distâncias no mesmo curso" },
  },
  modules: {
    title: "O que você vai aprender",
    intro: "Um sábado de curso, das 8h30 às 17h30.",
    groups: [
      { icon: "pulse", title: "Avaliação clínica funcional", summary: "Teia de Nutrição Funcional e rastreamento metabólico do corredor.", items: [] },
      { icon: "chart", title: "Avaliação bioquímica e antropométrica", summary: "Exames e composição corporal para embasar a conduta.", items: [] },
      { icon: "bolt", title: "Fisiologia e bioenergética da corrida", summary: "Como o corpo produz energia em cada tipo de prova.", items: [] },
      { icon: "calendar", title: "Periodização no endurance", summary: "Periodização nutricional, dos ergogênicos e da hidratação.", items: [] },
      { icon: "chat", title: "Casos clínicos", summary: "Estratégias para prova curta, meia maratona, maratona e ultramaratona.", items: [] },
    ],
  },
  features: [
    { icon: "chat", title: "Casos clínicos", text: "Quatro casos: prova curta, meia maratona, maratona e ultramaratona." },
    { icon: "bolt", title: "Atualizado", text: "Periodização dos ergogênicos e da hidratação no endurance." },
    { icon: "live", title: "Presencial ou ao vivo", text: "Na sede da NutMed, no Centro do Rio, ou com transmissão ao vivo. Aula gravada por 30 dias." },
    { icon: "users", title: "Professora doutora", text: "Letícia Penedo, doutora pela UFRJ e pós-doutora em Ciência do Exercício pela UFF." },
  ],
  modes: [
    { icon: "users", title: "Presencial" },
    { icon: "live", title: "Ao vivo online" },
  ],
  pendingNotes: ["Foto da professora Letícia Penedo (por enquanto, iniciais)", "Foto de capa: Magnific free 4166809, baixar a licença"],
};
