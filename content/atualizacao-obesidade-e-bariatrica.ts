import type { Course } from "./types";
import * as S from "./shared";

// Fonte: nutmed.com.br/cursos/intervencao-na-obesidade-e-cirurgia-bariatrica/ ("Intervenção na Obesidade e cirurgia
// bariátrica: abordagem completa"), lida em 07/12/2026. Curso de ATUALIZAÇÃO online, com aulas gravadas.
// Sem preço, sem data e sem selo MEC. O site não informa a carga horária.

export const atualizacaoObesidadeEBariatrica: Course = {
  slug: "atualizacao-obesidade-e-bariatrica",
  program: "atualizacao",
  look: "light",
  modality: "ead",
  theme: "clinical",
  ctaImage: "/img/turma-evento-provisoria.jpg",
  tape: "Inscrições abertas · Comece hoje",
  rdConversionId: "Atualização Intervenção na Obesidade e Cirurgia Bariátrica",
  coordinator: {
    name: "Profa. Dra. Fernanda Mattos",
    role: "Professora do curso",
    bio: [
      "Nutricionista do Programa de Obesidade e Cirurgia Bariátrica do Hospital Universitário Clementino Fraga Filho (UFRJ)",
      "Doutora em Ciências Nutricionais e mestre em Clínica Médica pela UFRJ",
      "Diploma de Competência em Sobrepeso e Obesidade pelo Colégio Oficial de Médicos de Barcelona",
      "Membro da SBCBM, IFSO, ABESO e SPEO",
    ],
    photo: "/img/coord/fernanda-mattos.jpg",
  },
  featuresGrid: true,
  seo: {
    title: "Intervenção na Obesidade e Cirurgia Bariátrica | Curso de atualização | NutMed",
    description:
      "Curso online para nutricionistas: obesidade e cirurgia bariátrica do diagnóstico ao acompanhamento tardio, com guias e consensos atuais.",
  },
  og: {
    kicker: "Curso de atualização online",
    title: "Obesidade e",
    highlight: "Cirurgia Bariátrica",
    footer: "Abordagem completa · Aulas gravadas",
    image: "/img/og/obesidade-og.jpg",
  },
  badge: {
    ring: "ATUALIZAÇÃO • ONLINE • NUTMED •",
    strong: "No seu",
    text: "ritmo",
    label: "Curso online, no seu ritmo",
  },
  featuresTitle: "Segurança para conduzir cada caso",
  cta: { pill: "Curso de atualização", title: "Obesidade e", highlight: "Cirurgia Bariátrica", note: "Online · aulas gravadas" },
  hero: {
    eyebrow: "Curso de atualização",
    modality: { before: "Curso", strong: "online", after: "· aulas gravadas" },
    title: "Intervenção na Obesidade e",
    highlight: "Cirurgia Bariátrica",
    subtitle:
      "Do tratamento clínico da obesidade ao pré e pós-operatório da bariátrica, com o que há de mais atual em guias, consensos e estratégias de adesão.",
    chips: [
      { icon: "play", label: "Aulas gravadas" },
      { icon: "globe", label: "Online, no seu ritmo" },
      { icon: "clinic", label: "Obesidade e bariátrica" },
      { icon: "file", label: "Certificado de participação" },
    ],
    seals: [],
    image: "/img/atualizacao-obesidade-capa.jpg",
    imageAlt: "Nutricionista mostrando um plano no tablet para uma paciente durante a consulta",
  },
  stats: [
    { value: "2", label: "módulos: obesidade e bariátrica" },
    { value: "100%", label: "online, com aulas gravadas" },
    { value: "HUCFF", label: "experiência no hospital da UFRJ" },
    S.STAT_ALUNOS,
  ],
  topics: [
    "Fisiopatologia da obesidade",
    "Tratamento farmacológico",
    "Dietas para perda de peso",
    "Técnicas cirúrgicas",
    "Pré-operatório",
    "Pós-operatório",
    "Fome e saciedade",
    "Reganho de peso",
  ],
  audience: {
    title: "Para nutricionistas que atendem pacientes com obesidade",
    intro:
      "Para nutricionistas e estudantes de nutrição que atendem pessoas com obesidade, antes ou depois da cirurgia bariátrica, e querem conduzir cada caso com mais segurança.",
    bullets: [
      "Entender a obesidade dos fatores neuronais e endócrinos ao trato gastrointestinal",
      "Conhecer o tratamento farmacológico e as suas implicações na conduta",
      "Preparar o paciente para a cirurgia e conduzir o pré e o pós-operatório",
      "Prevenir e tratar complicações nutricionais e o reganho de peso",
    ],
  },
  hook: {
    icon: "heart",
    kicker: "Obesidade · bariátrica · acompanhamento",
    title: "Todas as ferramentas para conduzir o paciente com obesidade",
    text: "Com uma professora que atua no programa de obesidade e cirurgia bariátrica de um hospital universitário, o curso reúne o tratamento clínico e o cirúrgico e mostra estratégias para que o paciente siga o plano.",
    stat: { value: "2 em 1", label: "obesidade e cirurgia bariátrica no mesmo curso" },
  },
  modules: {
    title: "O que você vai aprender",
    intro: "Dois grandes módulos, da obesidade ao acompanhamento tardio da bariátrica. O programa completo você recebe da nossa equipe.",
    groups: [
      { icon: "pulse", title: "Bases da obesidade", summary: "Epidemiologia, etiologia e fatores neuronais, endócrinos, gástricos e intestinais.", items: [] },
      { icon: "check", title: "Tratamento clínico", summary: "Tratamento farmacológico, modalidades dietéticas e guias e consensos atuais de dieta e suplementação.", items: [] },
      { icon: "users", title: "A cirurgia bariátrica", summary: "Equipe multidisciplinar, técnicas cirúrgicas e endoscópicas.", items: [] },
      { icon: "clinic", title: "Pré e pós-operatório", summary: "Preparo nutricional e terapia de suporte antes e depois da cirurgia.", items: [] },
      { icon: "chart", title: "Acompanhamento tardio", summary: "Fome e saciedade, complicações nutricionais e como intervir no reganho de peso.", items: [] },
    ],
  },
  features: [
    { icon: "play", title: "Aulas gravadas", text: "Assista quando e onde quiser, quantas vezes precisar." },
    { icon: "clinic", title: "Experiência hospitalar", text: "Professora do programa de obesidade e cirurgia bariátrica do hospital universitário da UFRJ." },
    { icon: "book", title: "Guias e consensos", text: "O que há de mais atual em dieta e suplementação na obesidade e na bariátrica." },
    { icon: "file", title: "Certificado", text: "Certificado de participação para nutricionistas e estudantes de nutrição." },
  ],
  modes: [
    { icon: "globe", title: "Online" },
    { icon: "play", title: "Aulas gravadas" },
  ],
  pendingNotes: ["Confirmar a carga horária (o site não informa)", "Foto de capa: licença Magnific a baixar"],
};
