import type { Course } from "./types";
import * as S from "./shared";

// Fonte: nutmed.com.br/cursos/exames-laboratoriais-de-micronutrientes/ ("Atualização em Interpretação de Exames
// Laboratoriais de Micronutrientes (gravação Zoom)"), lida em 07/12/2026. Curso de ATUALIZAÇÃO online, com aulas
// gravadas. Sem preço, sem data e sem selo MEC. O site não informa a carga horária.

export const atualizacaoExamesDeMicronutrientes: Course = {
  slug: "atualizacao-exames-de-micronutrientes",
  program: "atualizacao",
  look: "light",
  modality: "ead",
  theme: "quality",
  ctaImage: "/img/turma-evento-provisoria.jpg",
  tape: "Inscrições abertas · Comece hoje",
  rdConversionId: "Atualização Interpretação de Exames Laboratoriais de Micronutrientes",
  coordinator: {
    name: "Profa. Dra. Paula Normando",
    role: "Professora do curso",
    bio: [
      "Nutricionista pela UERJ, mestre e doutora em Alimentação, Nutrição e Saúde (UERJ)",
      "Pós-doutora pelo Instituto de Nutrição da UFRJ",
      "Experiência em genômica nutricional, bioquímica nutricional e micronutrientes",
    ],
    photo: "/img/coord/paula-normando.jpg",
  },
  featuresGrid: true,
  seo: {
    title: "Interpretação de Exames Laboratoriais de Micronutrientes | Curso de atualização | NutMed",
    description:
      "Curso online para nutricionistas: interprete exames de ferro, zinco, selênio, vitaminas A, D, E, B12 e ácido fólico na rotina do consultório.",
  },
  og: {
    kicker: "Curso de atualização online",
    title: "Exames Laboratoriais de",
    highlight: "Micronutrientes",
    footer: "Interpretação na prática clínica · Aulas gravadas",
    image: "/img/og/micronutrientes-og.jpg",
  },
  badge: {
    ring: "ATUALIZAÇÃO • ONLINE • NUTMED •",
    strong: "No seu",
    text: "ritmo",
    label: "Curso online, no seu ritmo",
  },
  featuresTitle: "Exames que você vai ler com segurança",
  cta: { pill: "Curso de atualização", title: "Exames Laboratoriais de", highlight: "Micronutrientes", note: "Online · aulas gravadas" },
  hero: {
    eyebrow: "Curso de atualização",
    modality: { before: "Curso", strong: "online", after: "· aulas gravadas" },
    title: "Exames Laboratoriais de",
    highlight: "Micronutrientes",
    subtitle:
      "Leia os exames de vitaminas e minerais com segurança e transforme o resultado em conduta no consultório, da carência às associações com obesidade e doenças crônicas.",
    chips: [
      { icon: "play", label: "Aulas gravadas" },
      { icon: "globe", label: "Online, no seu ritmo" },
      { icon: "lab", label: "8 micronutrientes" },
      { icon: "file", label: "Certificado de participação" },
    ],
    seals: [],
    image: "/img/atualizacao-micronutrientes-capa.jpg",
    imageAlt: "Nutricionista revisando exames com uma paciente no consultório",
  },
  stats: [
    { value: "8", label: "micronutrientes analisados" },
    { value: "100%", label: "online, com aulas gravadas" },
    { value: "Pós-doc", label: "professora pós-doutora pela UFRJ" },
    S.STAT_ALUNOS,
  ],
  topics: ["Ferro", "Zinco", "Selênio", "Vitamina A", "Vitamina D", "Vitamina E", "Vitamina B12", "Ácido fólico"],
  audience: {
    title: "Para nutricionistas que pedem e leem exames no consultório",
    intro:
      "Para nutricionistas e estudantes de nutrição que querem interpretar exames de micronutrientes com segurança no atendimento em consultório ou como personal diet.",
    bullets: [
      "Entender o metabolismo e as funções de cada micronutriente",
      "Saber o que cada marcador laboratorial mostra e quais são os seus limites",
      "Identificar carências e relacionar com obesidade e outras doenças crônicas",
      "Levar o resultado do exame para a conduta nutricional",
    ],
  },
  hook: {
    icon: "lab",
    kicker: "Metabolismo · marcadores · conduta",
    title: "Do número no laudo à conduta no consultório",
    text: "Exames de vitaminas e minerais fazem parte da rotina do nutricionista, mas o valor de referência sozinho não conta a história toda. O curso mostra como ler cada marcador junto com o metabolismo do nutriente e o quadro do paciente.",
    stat: { value: "8", label: "micronutrientes, um por um" },
  },
  modules: {
    title: "O que você vai aprender",
    intro: "Metabolismo, funções e análise laboratorial de cada micronutriente. O programa completo você recebe da nossa equipe.",
    groups: [
      { icon: "pulse", title: "Ferro e zinco", summary: "Metabolismo, funções e os marcadores para avaliar cada um.", items: [] },
      { icon: "shield", title: "Selênio e vitamina E", summary: "Antioxidantes: o que os exames mostram e como interpretar.", items: [] },
      { icon: "star", title: "Vitaminas A e D", summary: "Funções, avaliação laboratorial e situações de carência.", items: [] },
      { icon: "dna", title: "Vitamina B12 e ácido fólico", summary: "Metabolismo, marcadores e a relação entre os dois.", items: [] },
      { icon: "chart", title: "Carências e doenças crônicas", summary: "Avaliação de carências e associações com obesidade e outras doenças crônicas.", items: [] },
    ],
  },
  features: [
    { icon: "play", title: "Aulas gravadas", text: "Assista quando e onde quiser, quantas vezes precisar." },
    { icon: "lab", title: "Foco no laudo", text: "Leitura de cada marcador laboratorial voltada para a rotina do consultório." },
    { icon: "badge", title: "Professora especialista", text: "Mestre, doutora e pós-doutora, com experiência em bioquímica nutricional e micronutrientes." },
    { icon: "file", title: "Certificado", text: "Certificado de participação para nutricionistas e estudantes de nutrição." },
  ],
  modes: [
    { icon: "globe", title: "Online" },
    { icon: "play", title: "Aulas gravadas" },
  ],
  pendingNotes: ["Confirmar a carga horária (o site não informa)", "Foto de capa: licença Magnific a baixar"],
};
