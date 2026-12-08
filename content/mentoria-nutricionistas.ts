import type { Course } from "./types";
import * as S from "./shared";
import { DEPOIMENTOS_MENTORIA } from "./testimonials";

// Fonte: nutmed.com.br/cursos/mentoria-nutricionistas/ ("Mentoria NutMed: do diploma à carreira clínica 2.7"), lida em 07/12/2026.
// Não é pós-graduação: 2 meses, 7 encontros online ao vivo (1 por semana, gravados) + 1 encontro final presencial na sede,
// certificado de 30h. Mentora: Profa. Dra. Carolline Miranda (grafia do vídeo dela; o site também escreve "Caroline").
// Data da próxima turma ENTRA (tem encontro presencial; regra de 07/12/2026: presenciais mostram a data). Sem preço e sem o "2.7" (número da edição) na LP. Identidade da mentoria: lettering fino em ciano (fonte Italiana).

const NAME = { title: "Mentoria", highlight: "do diploma à carreira clínica" };

export const mentoriaNutricionistas: Course = {
  testimonials: DEPOIMENTOS_MENTORIA,
  slug: "mentoria-nutricionistas",
  program: "mentoria",
  theme: "mentoring",
  ctaImage: "/img/clinica-escola/discussao-caso.jpg",
  tape: S.TAPE,
  rdConversionId: "Mentoria NutMed - Do Diploma à Carreira Clínica",
  coordinator: {
    name: "Profa. Dra. Carolline Miranda",
    role: "Sua mentora",
    bio: [
      "Nutricionista pela UERJ, mestre e doutora em Ciências pela UERJ",
      "Pós-doutorado em Nutrição e Genética pela UERJ",
      "Professora e coordenadora universitária na UNESA",
      "Pós-graduada em Nutrição Clínica Ortomolecular, Fitoterapia e Biofuncional pela NutMed",
    ],
    photo: "/img/coord/carolline-miranda.jpg",
  },
  clinic: {
    kicker: "Conheça a mentora",
    vertical: true,
    title: "Um convite da Profa. Carolline",
    text: "Na mentoria você não é só mais um aluno assistindo aula: participa de encontros ao vivo, leva as suas dúvidas e discute casos clínicos com a mentora, que acompanha você de perto durante os dois meses.",
    bullets: [
      "Um encontro por semana, online e ao vivo",
      "Todos os encontros ficam gravados",
      "Grupo no WhatsApp para tirar dúvidas direto com a mentora",
      "Encontro final presencial na sede da NutMed, com networking",
    ],
    image: "/img/mentoria/poster-video.jpg",
    imageAlt: "Vídeo da Profa. Carolline Miranda apresentando a Mentoria NutMed",
    video: "/video/mentoria-carolline.mp4",
  },
  featuresGrid: true,
  journey: [
    { title: "Carreira e nicho", text: "Áreas de atuação, escolha de nicho e diagnóstico profissional" },
    { title: "A consulta", text: "Anamnese, condução da consulta e raciocínio clínico" },
    { title: "Avaliação", text: "Antropometria, software de nutrição e IA nos atendimentos" },
    { title: "Exames", text: "Os principais exames laboratoriais e a relação com a conduta" },
    { title: "Plano alimentar", text: "Construção do plano e estratégias de adesão" },
    { title: "Retornos", text: "Reavaliação, ajustes e como lidar com a baixa adesão" },
    { title: "Mercado", text: "Precificação, posicionamento e o seu plano de carreira" },
    { title: "Encontro final", text: "Apresentação dos planos de carreira e networking na sede da NutMed", place: "Presencial" },
  ],
  seo: {
    title: "Mentoria NutMed: do diploma à carreira clínica | NutMed",
    description:
      "Mentoria para nutricionistas e estudantes que querem atuar na clínica: encontros ao vivo, casos clínicos e plano de carreira com a mentora. Próxima turma: 28/04/2027.",
  },
  og: {
    kicker: "Mentoria NutMed",
    title: NAME.title,
    highlight: NAME.highlight,
    footer: "Início 28/04/2027 · Encontros ao vivo · Certificado de 30h",
    image: "/img/og/mentoria-og.jpg",
  },
  badgePosition: "bottom",
  badge: { ring: "MENTORIA • CARREIRA CLÍNICA • NUTMED •", strong: "Plano de", text: "carreira", label: "Plano de carreira com a mentora" },
  featuresTitle: "Uma mentoria, não só mais um curso",
  cta: { pill: "Mentoria NutMed", ...NAME },
  hero: {
    eyebrow: "Mentoria NutMed",
    modality: { before: "", strong: "2 meses", after: "de encontros ao vivo" },
    ...NAME,
    subtitle:
      "Para atender com segurança desde a primeira consulta: encontros ao vivo com a mentora, discussão de casos clínicos e um plano de carreira construído com você.",
    chips: [
      { icon: "calendar", label: "Início 28/04/2027" },
      { icon: "live", label: "Quartas, 19h às 20h30, ao vivo" },
      { icon: "play", label: "Todos os encontros gravados" },
      { icon: "chat", label: "Dúvidas direto com a mentora" },
    ],
    seals: [],
    image: "/img/mentoria-capa.jpg",
    imageAlt: "Nutricionista sorrindo em um encontro online pelo notebook, no consultório",
  },
  stats: [
    { value: "8", label: "encontros em 2 meses" },
    { value: "Ao vivo", label: "e gravados, 1 por semana" },
    { value: "30h", label: "de certificado" },
    S.STAT_ALUNOS,
  ],
  topics: [
    "Anamnese",
    "Raciocínio clínico",
    "Antropometria",
    "Software e IA",
    "Exames laboratoriais",
    "Plano alimentar",
    "Adesão do paciente",
    "Precificação",
    "Posicionamento",
    "Plano de carreira",
  ],
  audience: {
    title: "Para quem quer atender com segurança desde o início",
    intro:
      "Para nutricionistas e estudantes de Nutrição que querem atuar na área clínica: recém-formados, em transição de carreira ou com a sensação de que a graduação não preparou para o consultório.",
    bullets: [
      "Conduzir a consulta do início ao fim, da anamnese à conduta",
      "Desenvolver raciocínio clínico discutindo casos com a mentora",
      "Interpretar exames e montar planos alimentares que o paciente segue",
      "Organizar retornos, reavaliar e lidar com a baixa adesão",
      "Escolher um nicho, precificar e se posicionar no mercado",
      "Sair com um plano de carreira construído junto com a mentora",
    ],
  },
  hook: {
    icon: "star",
    kicker: "Da faculdade ao consultório",
    title: "Terminar a faculdade não é o mesmo que se sentir pronto para atender",
    text: "Muitos nutricionistas dominam a teoria, mas ainda têm dúvidas na hora de conduzir a consulta, interpretar exames ou montar o plano alimentar. A mentoria nasceu para encurtar essa distância e transformar insegurança em ponto de partida para uma carreira clínica sólida.",
    stat: { value: "2", label: "meses de acompanhamento próximo" },
  },
  modules: {
    title: "O que você vai viver nos encontros",
    intro: "Do primeiro atendimento ao plano de carreira. Os detalhes de cada encontro você recebe da nossa equipe.",
    groups: [
      {
        icon: "star",
        title: "Carreira e nicho",
        summary: "Áreas de atuação, escolha de nicho e diagnóstico profissional.",
        items: ["Áreas de atuação do nutricionista", "Como escolher um nicho", "Diagnóstico profissional individual"],
      },
      {
        icon: "chat",
        title: "A consulta do início ao fim",
        summary: "Anamnese, condução da consulta e raciocínio clínico.",
        items: ["Anamnese completa", "Como conduzir a consulta", "Raciocínio clínico"],
      },
      {
        icon: "pulse",
        title: "Avaliação na prática",
        summary: "Antropometria, software de nutrição e IA nos atendimentos.",
        items: ["Protocolos de avaliação antropométrica", "Software de nutrição", "Inteligência artificial nos atendimentos"],
      },
      {
        icon: "lab",
        title: "Exames sem complicação",
        summary: "Os principais exames laboratoriais e a relação com a conduta.",
        items: ["Principais exames laboratoriais", "Relação entre exames e condutas"],
      },
      {
        icon: "apple",
        title: "Plano alimentar e retornos",
        summary: "Planos que o paciente segue, reavaliação e adesão.",
        items: ["Construção do plano alimentar", "Estratégias de adesão", "Retornos e reavaliação"],
      },
      {
        icon: "chart",
        title: "Carreira e renda",
        summary: "Mercado, precificação, posicionamento e plano de carreira.",
        items: ["Mercado de trabalho", "Precificação", "Posicionamento profissional", "Plano de carreira"],
      },
    ],
  },
  features: [
    {
      icon: "chat",
      title: "Acesso direto à mentora",
      text: "Dúvidas respondidas pela própria mentora, nos encontros, no grupo de WhatsApp e na plataforma. Sem tutores no meio.",
    },
    {
      icon: "users",
      title: "Encontro final presencial",
      text: "Na sede da NutMed, no Centro do Rio: apresentação dos planos de carreira, feedback e networking. Gravado para quem não puder ir.",
    },
    {
      icon: "live",
      title: "6 meses de Nutripapos",
      text: "Encontros mensais ao vivo com docentes NutMed para discutir casos e atualidades, além de aulas bônus exclusivas.",
    },
    {
      icon: "badge",
      title: "Certificado de 30h",
      text: "Vale para horas complementares e currículo. Biblioteca de materiais com acesso vitalício à plataforma.",
    },
  ],
  modes: [
    { icon: "live", title: "Ao vivo" },
    { icon: "play", title: "Gravado" },
    { icon: "chat", title: "Grupo com a mentora" },
  ],
  pendingNotes: [],
};
