import type { TestimonialsBlock, IconName } from "./types";
import { DEPOIMENTOS_TRAINEE } from "./testimonials";

// Fonte: nutmed.com.br/cursos/projeto-trainee/ (lida em 07/12/2026) + carrossel do Instagram enviado pela Juliana
// (07/12/2026) e a arte clara do Trainee (artes-claras/trainee). Sem preço, sem data de início (regra das LPs),
// sem FAQ. Depoimento só em vídeo real de aluno (NutMED, 08/12/2026). O participante paga o programa: nada de prometer emprego, vaga ou salário.
// Supervisão: o carrossel e a arte citam Fernanda Osso e Tamiris Rachid; o site cita só a Tamiris na turma de 2027.

/** LP do Projeto Trainee: identidade clara das artes (fundo claro, luzes rosa/violeta/ciano/verde, caixa de título com linha branca). */
export type TraineePage = {
  slug: string;
  /** Nome oficial (JSON-LD, dataLayer). */
  name: string;
  /** Identificador da conversão no RD Station: só o nome do curso, sem data. */
  rdConversionId: string;
  seo: { title: string; description: string };
  /** Foto suave no fundo da imagem de compartilhamento (/og/<slug>.jpg). */
  og: { image: string; kicker: string; footer: string };
  hero: {
    kicker: string;
    subtitle: string;
    image: string;
    imageAlt: string;
  };
  facts: { value: string; unit?: string; label: string }[];
  supervisors: string[];
  /** Dia da semana e local (sem data de início). */
  /** Início da próxima turma (curso presencial mostra a data: NutMED, 07/12/2026). */
  schedule: { start: string; startIso: string; days: string; hours: string; place: string };
  /** Faixa animada de temas logo depois do hero. */
  topics: string[];
  audience: { title: string; intro: string; bullets: string[]; image: string; imageAlt: string };
  /** Selo em flor (pontas arredondadas) sobre a foto do hero. */
  badge: { ring: string; strong: string; text: string; label: string };
  steps: { tag: string; title: string; text: string }[];
  clinic: {
    title: string;
    text: string;
    bullets: string[];
    video: string;
    poster: string;
    gallery: { src: string; alt: string }[];
  };
  features: { icon: IconName; title: string; text: string }[];
  /** Foto do bloco colorido dos diferenciais. */
  featuresImage: { src: string; alt: string };
  pendingNotes: string[];
  /** Depoimentos em vídeo, antes do CTA final. */
  testimonials?: TestimonialsBlock;
};

export const projetoTrainee: TraineePage = {
  testimonials: DEPOIMENTOS_TRAINEE,
  slug: "projeto-trainee",
  name: "Projeto Trainee: Atendimento em Nutrição Clínica",
  rdConversionId: "Projeto Trainee - Atendimento em Nutrição Clínica",
  seo: {
    title: "Projeto Trainee: Atendimento em Nutrição Clínica | NutMed",
    description:
      "Treinamento prático supervisionado com pacientes reais na Clínica-Escola NutMed: início 23/03/2027, 50h com certificado, 6 encontros. Para nutricionistas e formandos.",
  },
  og: {
    image: "/img/og/trainee-og.jpg",
    kicker: "Treinamento prático supervisionado",
    footer: "Início 23/03/2027 · 50h com certificado · Clínica-Escola",
  },
  hero: {
    kicker: "Treinamento prático supervisionado",
    subtitle:
      "Experiência em consultório na área de Nutrição Clínica, com atendimento a pacientes reais na Clínica-Escola NutMed e supervisão docente.",
    image: "/img/trainee/hero-nutricionista.jpg",
    imageAlt: "Nutricionista de jaleco sorrindo à mesa do consultório, com notebook",
  },
  facts: [
    { value: "50", unit: "h", label: "de prática com certificado" },
    { value: "6", label: "encontros quinzenais" },
    { value: "3", label: "meses de programa" },
  ],
  supervisors: ["Fernanda Osso", "Tamiris Rachid"],
  schedule: { start: "23/03/2027", startIso: "2027-03-23", days: "Terças-feiras, quinzenais", hours: "8h30 às 17h30", place: "Clínica-Escola NutMed · Centro do Rio" },
  topics: [
    "Acolhimento e vínculo",
    "Anamnese nutricional",
    "Antropometria",
    "Bioimpedância",
    "Exames laboratoriais",
    "Plano alimentar",
    "Webdiet",
    "Discussão de caso",
    "Conduta nutricional",
  ],
  audience: {
    title: "Para quem quer atender em consultório com segurança",
    intro:
      "Para nutricionistas e estudantes do último ano de Nutrição que querem começar a atender ou ganhar mais traquejo no consultório.",
    bullets: [
      "Conduzir a consulta do acolhimento ao plano alimentar, com segurança",
      "Fazer anamnese, antropometria e avaliação dietética na prática",
      "Interpretar os exames laboratoriais mais pedidos no consultório",
      "Definir metas e orientações que o paciente consegue seguir",
      "Discutir cada caso com quem tem anos de consultório",
    ],
    // Magnific 33417238 (free), original em NutMED\fotos-trainee.
    image: "/img/trainee/consulta-anotacoes-d.jpg",
    imageAlt: "Nutricionista sorrindo enquanto anota a consulta, com a paciente de costas",
  },
  badge: { ring: "PRÁTICA SUPERVISIONADA • CLÍNICA-ESCOLA •", strong: "50h", text: "de prática", label: "50 horas de prática supervisionada" },
  steps: [
    {
      tag: "Encontro 1",
      title: "Treinamento do atendimento",
      text: "O passo a passo da consulta, da sala de espera ao plano alimentar, e a construção da anamnese nutricional.",
    },
    {
      tag: "Encontro 2",
      title: "Primeiros atendimentos",
      text: "Registro no software Webdiet, simulação de avaliação nutricional e os primeiros pacientes, com discussão de cada caso.",
    },
    {
      tag: "Encontros 3 a 6",
      title: "Atendimentos supervisionados",
      text: "De 4 a 5 pacientes por dia, com discussão do caso e definição da conduta junto com o professor depois de cada atendimento.",
    },
  ],
  clinic: {
    title: "A Clínica-Escola por dentro",
    text: "Consultórios equipados e uma sala de observação ao lado da sala de atendimento, onde a turma acompanha as consultas dos colegas.",
    bullets: [
      "Software Webdiet em cada atendimento",
      "Balança antropométrica adulto e pediátrica",
      "Adipômetro e fita antropométrica",
      "Bioimpedância tetrapolar Biodynamics",
      "Sala de observação contígua ao consultório",
    ],
    video: "/video/trainee-tamiris.mp4",
    poster: "/img/trainee/video-capa.jpg",
    gallery: [
      { src: "/img/clinica-escola/consulta-4.jpg", alt: "Atendimento na Clínica-Escola NutMed com supervisão" },
      { src: "/img/clinica-escola/discussao-caso.jpg", alt: "Consulta vista da sala de observação" },
      { src: "/img/clinica-escola/avaliacao.jpg", alt: "Avaliação antropométrica com supervisão" },
      { src: "/img/clinica-escola/consulta-1.jpg", alt: "Consulta com paciente real na Clínica-Escola" },
    ],
  },
  features: [
    {
      icon: "clinic",
      title: "Pacientes reais",
      text: "Atendimentos em nutrição clínica, fitoterapia, materno-infantil e esportiva na Clínica-Escola NutMed.",
    },
    {
      icon: "users",
      title: "Supervisão em cada consulta",
      text: "Docentes especialistas, com experiência de consultório, acompanham todos os atendimentos.",
    },
    {
      icon: "chat",
      title: "Discussão de cada caso",
      text: "Depois de cada paciente, a conduta nutricional é definida junto com o professor.",
    },
    {
      icon: "badge",
      title: "Certificado de 50h",
      text: "Seis encontros quinzenais ao longo de três meses, com certificado de prática de atendimento.",
    },
    {
      icon: "play",
      title: "Bônus: aula de Webdiet",
      text: "Treinamento no software usado nas consultas da Clínica-Escola.",
    },
  ],
  featuresImage: { src: "/img/clinica-escola/consulta-5.jpg", alt: "Atendimento supervisionado na Clínica-Escola NutMed" },
  pendingNotes: [
    "Supervisão: arte/carrossel citam Fernanda Osso e Tamiris Rachid; o site cita só Tamiris (turma 2027).",
    "Data de início (23/03/2027, terças 8h30-17h30) fica fora da LP pela regra das LPs; confirmar se o Trainee entra na exceção.",
  ],
};
