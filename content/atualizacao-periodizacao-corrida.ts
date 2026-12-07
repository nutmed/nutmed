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
  coordinator: { name: "Letícia Penedo", role: "Professora do curso", bio: [] },
  featuresGrid: true,
  seo: {
    title: "Periodização Nutricional do Atleta de Corrida | Curso de atualização | NutMed",
    description:
      "Curso de atualização presencial para nutricionistas: periodização nutricional do corredor, da curta distância ao ultramaratonista, com avaliação, ergogênicos e casos clínicos.",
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
      { icon: "calendar", label: "Um sábado de curso" },
      { icon: "pin", label: "Na sede, no Centro do Rio" },
      { icon: "live", label: "Ou ao vivo, online" },
      { icon: "file", label: "Certificado de participação" },
    ],
    seals: [],
    image: "/img/atualizacao-periodizacao-corrida-capa.jpg",
    imagePosition: "50% 30%",
    imageAlt: "Corredora sorrindo na posição de largada em uma pista",
  },
  stats: [
    { value: "5 km", label: "à ultramaratona" },
    { value: "3", label: "eixos de avaliação" },
    { value: "1 dia", label: "presencial ou ao vivo" },
    S.STAT_ALUNOS,
  ],
  topics: ["Corrida de rua", "Ultramaratona", "Periodização", "Antropometria", "Avaliação dietética", "Exames bioquímicos", "Ergogênicos", "Hidratação", "Casos clínicos"],
  audience: {
    title: "Para nutricionistas que atendem corredores",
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
    intro: "Um dia de curso, da avaliação à conduta. O programa completo você recebe da nossa equipe.",
    groups: [
      { icon: "pulse", title: "O corredor no consultório", summary: "Perfil do público, demandas de cada distância e o rastreamento nutricional.", items: [] },
      { icon: "chart", title: "Avaliação completa", summary: "Metodologias atuais de avaliação antropométrica, dietética e bioquímica.", items: [] },
      { icon: "bolt", title: "Recursos ergogênicos", summary: "As recomendações mais recentes e os ergogênicos disponíveis no mercado.", items: [] },
      { icon: "calendar", title: "Periodização", summary: "Estratégias nutricionais ao longo do ciclo de treino e da prova.", items: [] },
      { icon: "chat", title: "Casos clínicos", summary: "Condutas personalizadas da curta distância ao ultramaratonista.", items: [] },
    ],
  },
  features: [
    { icon: "chat", title: "Casos clínicos", text: "Toda a conduta é construída a partir de casos reais de corredores." },
    { icon: "bolt", title: "Atualizado", text: "As recomendações e os ergogênicos mais recentes para o atleta de corrida." },
    { icon: "live", title: "Presencial ou ao vivo", text: "Na sede da NutMed, no Centro do Rio, ou com transmissão ao vivo." },
    { icon: "file", title: "Certificado", text: "Certificado de participação para nutricionistas e estudantes de nutrição." },
  ],
  modes: [
    { icon: "users", title: "Presencial" },
    { icon: "live", title: "Ao vivo online" },
  ],
  pendingNotes: [
    "Data da próxima turma (o pop-up do site mostra sábado, 11 de abril, da turma de 2026)",
    "Quem dá o curso e a carga horária (o site não informa)",
    "Foto de capa: Magnific free 4166809, baixar a licença",
  ],
};
