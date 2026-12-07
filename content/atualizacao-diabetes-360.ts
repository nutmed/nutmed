import type { Course } from "./types";
import * as S from "./shared";

// Fonte: planilha de cronograma da NutMED (print da Juliana, 07/12/2026): "NUTRIÇÃO EM DIABETES 360º: estratégias
// nutricionais na prática...", sábado 20/03, área Clínica, confirmado. O curso NÃO existe no site; nome completo,
// professora, carga horária e programa ainda não vieram. Os blocos de conteúdo abaixo são PROVISÓRIOS, montados a
// partir do nome do curso (ver pendingNotes). Curso de ATUALIZAÇÃO presencial (com transmissão ao vivo, como a
// Periodização): mostra a data da próxima turma. Sem preço e sem selo MEC.

export const atualizacaoDiabetes360: Course = {
  slug: "atualizacao-nutricao-em-diabetes-360",
  program: "atualizacao",
  look: "light",
  modality: "presencial",
  theme: "clinical",
  ctaImage: "/img/turma-evento-provisoria.jpg",
  tape: S.TAPE,
  rdConversionId: "Atualização Nutrição em Diabetes 360",
  startLabel: "Sábado, 20/03/2027", // próxima turma (planilha da NutMED, via Juliana 07/12/2026)
  featuresGrid: true,
  seo: {
    title: "Nutrição em Diabetes 360º | Curso de atualização | NutMed",
    description:
      "Curso de atualização presencial para nutricionistas: estratégias nutricionais na prática para o paciente com diabetes, da avaliação à conduta, com casos clínicos.",
  },
  og: {
    kicker: "Curso de atualização presencial",
    title: "Nutrição em",
    highlight: "Diabetes 360º",
    footer: "Sábado, 20/03/2027 · Presencial ou ao vivo",
    image: "/img/atualizacao-diabetes-360-capa.jpg",
  },
  badge: {
    ring: "ATUALIZAÇÃO • DIABETES • NUTMED •",
    strong: "Presencial",
    text: "ou ao vivo",
    label: "Aula presencial com transmissão ao vivo",
  },
  featuresTitle: "Um sábado inteiro dedicado ao paciente com diabetes",
  cta: { pill: "Curso de atualização", title: "Nutrição em", highlight: "Diabetes 360º", note: "Presencial ou ao vivo online" },
  hero: {
    eyebrow: "Curso de atualização",
    title: "Nutrição em",
    highlight: "Diabetes 360º",
    subtitle:
      "Estratégias nutricionais na prática para o paciente com diabetes: uma visão completa, da avaliação ao plano alimentar e ao acompanhamento, a partir de casos clínicos.",
    chips: [
      { icon: "calendar", label: "Um sábado de curso" },
      { icon: "pin", label: "Na sede, no Centro do Rio" },
      { icon: "live", label: "Ou ao vivo, online" },
      { icon: "chat", label: "Casos clínicos" },
    ],
    seals: [],
    image: "/img/atualizacao-diabetes-360-capa.jpg",
    imagePosition: "58% 35%",
    imageAlt: "Mulher medindo a glicemia em casa, com o aplicativo de controle no celular",
  },
  stats: [
    { value: "360º", label: "do paciente com diabetes" },
    { value: "1 dia", label: "presencial ou ao vivo" },
    { value: "Prática", label: "a partir de casos clínicos" },
    S.STAT_ALUNOS,
  ],
  topics: ["Diabetes", "Avaliação", "Plano alimentar", "Casos clínicos"],
  audience: {
    title: "Para nutricionistas que atendem pacientes com diabetes",
    intro:
      "O diabetes está entre as condições mais presentes no consultório. Para nutricionistas que querem olhar o paciente por inteiro e sair com estratégias para aplicar já na próxima consulta.",
    bullets: [
      "Avaliar o paciente com diabetes de forma completa",
      "Interpretar os exames que orientam a conduta nutricional",
      "Montar estratégias alimentares individualizadas e possíveis de seguir",
      "Acompanhar o paciente e ajustar a conduta ao longo do tratamento",
    ],
  },
  hook: {
    icon: "pulse",
    kicker: "Avaliação · estratégia · acompanhamento",
    title: "O paciente inteiro, não só a glicemia",
    text: "Diabetes 360º é olhar além do número do exame: rotina, alimentação, comportamento e evolução do paciente. O curso junta essas peças numa conduta nutricional prática, discutida em casos clínicos.",
    stat: { value: "360º", label: "do diagnóstico ao acompanhamento" },
  },
  modules: {
    title: "O que você vai aprender",
    intro: "Um dia de curso, da avaliação à conduta. O programa completo você recebe da nossa equipe.",
    groups: [
      { icon: "pulse", title: "O paciente com diabetes", summary: "Quem chega ao consultório e o que muda na conduta em cada caso.", items: [] },
      { icon: "chart", title: "Avaliação e exames", summary: "Avaliação nutricional e os exames que orientam as decisões.", items: [] },
      { icon: "file", title: "Estratégias nutricionais", summary: "Plano alimentar individualizado, aplicável à rotina do paciente.", items: [] },
      { icon: "calendar", title: "Acompanhamento", summary: "Adesão, ajustes da conduta e evolução ao longo do tratamento.", items: [] },
      { icon: "chat", title: "Casos clínicos", summary: "Condutas discutidas a partir de casos da prática.", items: [] },
    ],
  },
  features: [
    { icon: "chat", title: "Casos clínicos", text: "A conduta é construída a partir de casos da prática do consultório." },
    { icon: "pulse", title: "Visão 360º", text: "Avaliação, estratégia e acompanhamento do paciente com diabetes num só curso." },
    { icon: "live", title: "Presencial ou ao vivo", text: "Na sede da NutMed, no Centro do Rio, ou com transmissão ao vivo." },
    { icon: "file", title: "Para aplicar já", text: "Estratégias para levar direto para a próxima consulta." },
  ],
  modes: [
    { icon: "users", title: "Presencial" },
    { icon: "live", title: "Ao vivo online" },
  ],
  pendingNotes: [
    "Nome completo do curso (a planilha corta em 'estratégias nutricionais na prática...')",
    "Professora/professor, carga horária e programa (o curso não está no site): blocos de conteúdo são provisórios",
    "Confirmar se é presencial com transmissão ao vivo, como a Periodização",
    "Foto de capa: mulher medindo a glicemia (Magnific, enviada pela Juliana 07/12)",
  ],
};
