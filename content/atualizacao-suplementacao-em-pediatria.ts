import type { Course } from "./types";
import * as S from "./shared";

// Fonte: nutmed.com.br/cursos/suplementacao-nutricional-em-pediatria/ ("Suplementação Nutricional em Pediatria:
// Prática Clínica Atualizada"), lida em 07/12/2026. Curso de ATUALIZAÇÃO (não é pós): 8h, presencial na sede com
// transmissão online. Sem data da turma, sem preço e sem selo MEC.

export const atualizacaoSuplementacaoEmPediatria: Course = {
  slug: "atualizacao-suplementacao-em-pediatria",
  program: "atualizacao",
  look: "light",
  modality: "presencial",
  theme: "supplement",
  ctaImage: "/img/turma-evento-provisoria.jpg",
  tape: S.TAPE,
  rdConversionId: "Atualização Suplementação Nutricional em Pediatria",
  coordinator: {
    name: "Vanessa Monteiro",
    role: "Professora do curso",
    bio: [
      "Nutricionista pela UFRJ, atua em pediatria e nutrição materno-infantil há mais de 25 anos",
      "Especialista em Nutrição Clínica, Materno-Infantil, Ortomolecular, Fitoterapia Funcional e Suplementação em Pediatria",
      "Autora do capítulo “Suplementação nas Dificuldades Alimentares” do livro Seletividade Alimentar (Rubio, 2025)",
      "Docente de pós-graduação na NutMed",
    ],
    photo: "/img/coord/vanessa-monteiro.jpg",
  },
  featuresGrid: true,
  seo: {
    title: "Suplementação Nutricional em Pediatria | Curso de atualização | NutMed",
    description:
      "Curso de atualização para nutricionistas: suplementação na infância com segurança, da avaliação à prescrição, com casos reais. Presencial ou online.",
  },
  og: {
    kicker: "Curso de atualização",
    title: "Suplementação Nutricional",
    highlight: "em Pediatria",
    footer: "Prática clínica atualizada · Presencial ou online · 8h",
    image: "/img/og/pediatria-og.jpg",
  },
  badge: {
    ring: "ATUALIZAÇÃO • CASOS REAIS • NUTMED •",
    strong: "8h",
    text: "de aula",
    label: "Curso de 8 horas com casos reais",
  },
  featuresTitle: "Um dia inteiro de prática clínica",
  cta: { pill: "Curso de atualização", title: "Suplementação Nutricional", highlight: "em Pediatria", note: "Presencial ou online" },
  hero: {
    eyebrow: "Curso de atualização",
    modality: { before: "Curso de", strong: "8h", after: "· presencial ou online" },
    title: "Suplementação Nutricional",
    highlight: "em Pediatria",
    subtitle:
      "Saiba quando suplementar, quanto e com qual produto em cada perfil de criança, de acordo com as recomendações atuais e com discussão de casos reais.",
    chips: [
      { icon: "clock", label: "8h em um dia de curso" },
      { icon: "pin", label: "Na sede, no Centro do Rio" },
      { icon: "live", label: "Ou ao vivo, online" },
      { icon: "file", label: "Certificado de participação" },
    ],
    seals: [],
    image: "/img/atualizacao-pediatria-capa.jpg",
    imagePosition: "68% 50%",
    imageAlt: "Nutricionista em consulta batendo a mão com uma menina, ao lado da mãe",
  },
  stats: [
    { value: "8h", label: "de aula em um dia" },
    { value: "8", label: "nutrientes com protocolo" },
    { value: "4", label: "perfis clínicos pediátricos" },
    S.STAT_ALUNOS,
  ],
  topics: [
    "Ferro",
    "Vitamina D",
    "Zinco",
    "Vitamina B12",
    "Ômega-3",
    "Seletividade alimentar",
    "TEA e TDAH",
    "Prematuridade",
    "Vegetarianismo infantil",
  ],
  audience: {
    title: "Para nutricionistas que atendem crianças",
    intro:
      "Para nutricionistas e estudantes de nutrição que recebem crianças com dietas restritivas, seletividade alimentar ou condições clínicas e querem prescrever suplementos com segurança e embasamento.",
    bullets: [
      "Identificar deficiências nutricionais e os grupos de risco na infância",
      "Prescrever dentro do escopo do nutricionista (Resolução CFN nº 680/2021) e documentar no prontuário",
      "Seguir as recomendações da SBP, da AAP e da OMS por faixa etária",
      "Escolher a forma farmacêutica, a dose e as associações de cada suplemento",
    ],
  },
  hook: {
    icon: "chat",
    kicker: "Avaliação · protocolo · prescrição",
    title: "Do raciocínio clínico à prescrição, com casos reais",
    text: "A suplementação na pediatria é uma demanda cada vez maior no consultório. O curso reúne o que mudou nas recomendações e transforma isso em protocolos práticos por nutriente e por perfil de criança, com discussão de casos atendidos na rotina.",
    stat: { value: "25+", label: "anos de prática em pediatria da professora" },
  },
  modules: {
    title: "O que você vai aprender",
    intro: "Um dia de curso organizado em cinco blocos. O programa completo você recebe da nossa equipe.",
    groups: [
      {
        icon: "chart",
        title: "Deficiências na infância",
        summary: "Panorama epidemiológico, grupos de risco e avaliação na prática: anamnese, antropometria, clínica e bioquímica.",
        items: [],
      },
      {
        icon: "shield",
        title: "Legislação e recomendações",
        summary: "O escopo do nutricionista na prescrição, as recomendações da SBP, AAP e OMS e o registro no prontuário.",
        items: [],
      },
      {
        icon: "check",
        title: "Protocolos por nutriente",
        summary: "Ferro, vitamina D, zinco, B12, ômega-3, magnésio, cálcio e multivitamínico: indicação, dose e monitoramento.",
        items: [],
      },
      {
        icon: "users",
        title: "Perfis clínicos",
        summary: "Prematuridade, seletividade alimentar e TARE, TDAH e TEA, vegetarianismo e veganismo infantil.",
        items: [],
      },
      {
        icon: "lab",
        title: "Escolha do suplemento",
        summary: "Formas farmacêuticas, biodisponibilidade e associações, com discussão de casos clínicos.",
        items: [],
      },
    ],
  },
  features: [
    {
      icon: "chat",
      title: "Casos reais",
      text: "Discussão de casos atendidos na rotina de pediatria, do raciocínio clínico à prescrição.",
    },
    {
      icon: "check",
      title: "Protocolos prontos",
      text: "Critérios de indicação, doses por faixa etária e monitoramento de cada nutriente.",
    },
    {
      icon: "live",
      title: "Presencial ou online",
      text: "Na sede da NutMed, no Centro do Rio, ou ao vivo de onde você estiver.",
    },
    {
      icon: "file",
      title: "Certificado",
      text: "Certificado de participação para nutricionistas e estudantes de nutrição.",
    },
  ],
  modes: [
    { icon: "users", title: "Presencial" },
    { icon: "live", title: "Ao vivo online" },
  ],
  pendingNotes: [
    "Confirmar a próxima turma (a do site foi em 28/11/2026) e se as aulas ficam gravadas",
    "Foto da professora Vanessa Monteiro em alta (a atual é um recorte de vídeo, 200x200)",
    "Foto de capa: licença Magnific a baixar",
  ],
};
