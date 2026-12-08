import type { Course } from "./types";
import * as S from "./shared";

// Fonte: ementa da NutMED enviada pela Juliana (07/12/2026): "Nutrição em Diabetes 360°: estratégias nutricionais
// na prática clínica", sábado 20/03 (a ementa diz 2026; a próxima turma é 20/03/2027, sábado), 8h30 às 17h30,
// presencial na sede com transmissão ao vivo, aula gravada por 30 dias. Professora Ana Carolina Almeida.
// Sem preço (fica com o comercial) e sem selo MEC.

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
  coordinator: {
    name: "Dra. Ana Carolina Almeida",
    role: "Professora do curso",
    bio: [
      "Nutricionista pela UFRJ",
      "Pós-graduada em Doenças Crônicas Não Transmissíveis pelo Hospital Israelita Albert Einstein",
      "Certificada pela ADJ/IDF/SBD em Educação em Diabetes",
      "Pós-graduanda em Nutrição Esportiva e em Medicina Ayurvédica pela Plenitude Educação",
      "Formada em Medicina Ayurvédica",
      "Coach Nutricional certificada pela Professional Nutrition Coaching",
    ],
    photo: "/img/coord/ana-carolina-almeida.jpg", // foto enviada pela NutMED (Drive, 08/12/2026)
  },
  featuresGrid: true,
  purchase: { price: "R$ 300", value: 300, note: "Presencial ou ao vivo · aula gravada por 30 dias", checkoutUrl: "https://nutmed.com.br/cursos/nutricao-em-diabetes-360o-estrategias-nutricionais-na-pratica-clinica/" }, // página do produto no site (link enviado pela Juliana 08/12); a compra é feita lá
  seo: {
    title: "Nutrição em Diabetes 360° | Curso de atualização | NutMed",
    description:
      "Atualização presencial para nutricionistas e estudantes de nutrição: DM1 e DM2, contagem de carboidratos, CGM, GLP-1 e casos clínicos.",
  },
  og: {
    kicker: "Curso de atualização presencial",
    title: "Nutrição em",
    highlight: "Diabetes 360°",
    footer: "Sábado, 20/03/2027 · Presencial ou ao vivo",
    image: "/img/og/diabetes-360-og.jpg",
  },
  badge: {
    ring: "ATUALIZAÇÃO • DIABETES • NUTMED •",
    strong: "Presencial",
    text: "ou ao vivo",
    label: "Aula presencial com transmissão ao vivo",
  },
  featuresTitle: "Um sábado inteiro dedicado ao paciente com diabetes",
  cta: { pill: "Curso de atualização", title: "Nutrição em", highlight: "Diabetes 360°", note: "Presencial ou ao vivo online" },
  hero: {
    eyebrow: "Curso de atualização",
    title: "Nutrição em",
    highlight: "Diabetes 360°",
    subtitle:
      "Estratégias nutricionais na prática clínica: do plano alimentar individualizado e da contagem de carboidratos à monitorização contínua da glicose e às novas terapias, como GLP-1.",
    chips: [
      { icon: "users", label: "Para nutricionistas e estudantes de nutrição" },
      { icon: "calendar", label: "Sábado, das 8h30 às 17h30" },
      { icon: "pin", label: "Na sede, no Centro do Rio" },
      { icon: "live", label: "Ou ao vivo, online" },
      { icon: "play", label: "Aula gravada por 30 dias" },
    ],
    seals: [],
    image: "/img/atualizacao-diabetes-360-capa.jpg",
    imagePosition: "58% 35%",
    imageAlt: "Mulher medindo a glicemia em casa, com o aplicativo de controle no celular",
  },
  stats: [
    { value: "DM1 e DM2", label: "no mesmo curso" },
    { value: "8h", label: "presencial ou ao vivo" },
    { value: "30 dias", label: "de acesso à aula gravada" },
    S.STAT_ALUNOS,
  ],
  topics: ["Diabetes tipo 1", "Diabetes tipo 2", "Contagem de carboidratos", "Monitorização contínua da glicose", "GLP-1", "Casos clínicos"],
  audience: {
    title: "Para nutricionistas e estudantes de nutrição",
    intro:
      "Novas evidências e tecnologias mudam o cuidado com o diabetes o tempo todo. Para nutricionistas e estudantes de nutrição que querem transformar ciência em estratégias nutricionais efetivas no consultório.",
    bullets: [
      "Individualizar o plano alimentar no diabetes tipo 1 e tipo 2",
      "Integrar a contagem de carboidratos à insulinoterapia",
      "Interpretar relatórios de monitorização contínua da glicose",
      "Conduzir a nutrição de pacientes em uso de GLP-1 e GIP/GLP-1",
    ],
  },
  hook: {
    icon: "pulse",
    kicker: "Ciência · raciocínio clínico · conduta",
    title: "Mais que atualização: decisão clínica",
    text: "O curso desenvolve o raciocínio clínico para diferentes perfis de pacientes, considerando necessidades metabólicas, condições clínicas, preferências alimentares e os desafios de adesão ao tratamento.",
    stat: { value: "360°", label: "do DM1 e DM2 às novas terapias" },
  },
  modules: {
    title: "O que você vai aprender",
    intro: "Um sábado de curso, das 8h30 às 17h30.",
    groups: [
      { icon: "file", title: "Fundamentos e individualização", summary: "Fisiopatologia do DM1 e DM2, diretrizes atuais e plano alimentar individualizado.", items: [] },
      { icon: "chart", title: "Diabetes tipo 1 e tecnologias", summary: "Contagem de carboidratos, insulinoterapia e relatórios de monitorização contínua da glicose.", items: [] },
      { icon: "pulse", title: "Diabetes tipo 2 e controle metabólico", summary: "Controle glicêmico e risco cardiometabólico, com obesidade, dislipidemia, hipertensão e doença renal.", items: [] },
      { icon: "bolt", title: "Novas terapias", summary: "GLP-1 e GIP/GLP-1: apetite, proteína, massa muscular e manejo dos efeitos adversos.", items: [] },
      { icon: "chat", title: "Casos clínicos", summary: "Tomada de decisão nutricional a partir de casos da prática.", items: [] },
    ],
  },
  features: [
    { icon: "chat", title: "Casos clínicos", text: "Raciocínio clínico e tomada de decisão diante de diferentes perfis de pacientes." },
    { icon: "chart", title: "Tecnologia na prática", text: "Relatórios de monitorização contínua: tempo no alvo, abaixo do alvo e padrões glicêmicos." },
    { icon: "live", title: "Presencial ou ao vivo", text: "Na sede da NutMed, no Centro do Rio, ou com transmissão ao vivo. Aula gravada por 30 dias." },
    { icon: "users", title: "Professora da SBD", text: "Ana Carolina Almeida, educadora em diabetes e membro do departamento de nutrição da SBD." },
  ],
  modes: [
    { icon: "users", title: "Presencial" },
    { icon: "live", title: "Ao vivo online" },
  ],
  pendingNotes: ["Foto da professora Ana Carolina Almeida (por enquanto, iniciais)"],
};
