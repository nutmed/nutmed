import type { Course, Feature, Stat } from "./types";

// Trechos iguais em todas as LPs. Textos revisados pela NutMed em 12/2026 (doc "Correções materiais de divulgação Pós").

export const STAT_ALUNOS: Stat = { value: "20 mil+", label: "alunos formados desde 2005" };

export const FACULTY_NOTE =
  "Além dos docentes em destaque, a pós conta com vários outros professores, todos mestres e doutores e autoridades em suas áreas de atuação.";

export const NUTRIPAPO: Feature = {
  icon: "live",
  title: "Nutripapos",
  text: "Encontros mensais bônus com nossos docentes, para discussão de casos clínicos complexos e atualidades.",
};

export const MATERIAL_PRESENCIAL: Feature = {
  icon: "file",
  title: "Material de cada aula",
  text: "Apostila em texto a cada aula, slides de cada aula em PDF e kit pós com brindes personalizados no 1º dia de aula.",
};

export const MATERIAL_EAD: Feature = {
  icon: "file",
  title: "Material de cada aula",
  text: "Apostila em texto a cada aula e slides de cada aula em PDF, para estudar e consultar quando quiser.",
};

export const TRES_EM_UM: Feature = {
  icon: "live",
  title: "Modalidade 3 em 1",
  text: "Aula presencial na sede, transmissão ao vivo e aulas gravadas disponíveis durante toda a pós.",
};

export const ONLINE_RITMO: Feature = {
  icon: "play",
  title: "EAD, no seu ritmo",
  text: "Aulas gravadas na plataforma da NutMed, disponível 24 horas, com tira-dúvidas com os docentes pelo chat.",
};

export const MEC: Feature = {
  icon: "badge",
  title: "Reconhecida pelo MEC",
  text: "Pós-graduação lato sensu da NutMed, com certificado registrado. TCC não obrigatório.",
};

export const MODES_PRESENCIAL: Course["modes"] = [
  { icon: "users", title: "Presencial" },
  { icon: "live", title: "Ao vivo" },
  { icon: "play", title: "Gravada" },
];

export const MODES_EAD: Course["modes"] = [
  { icon: "globe", title: "EAD" },
  { icon: "chat", title: "Chat com docentes" },
  { icon: "live", title: "Nutripapos" },
];

export const MODALITY_EAD = { before: "Modalidade", strong: "EAD", after: "" };

export const BADGE_EAD = {
  ring: "PÓS EAD • NO SEU RITMO • NUTMED •",
  strong: "No seu",
  text: "ritmo",
  label: "EAD, no seu ritmo",
};

export const TAPE = "Inscrições abertas · Turma 2027 · Vagas limitadas";

// Pós online: mesma estrutura em todos os cursos (site da NutMed, 12/2026).
export const EAD_START = "03/02/2027";
export const EAD_CHIPS: Course["hero"]["chips"] = [
  { icon: "calendar", label: `Início ${EAD_START}` },
  { icon: "globe", label: "EAD, no seu ritmo" },
  { icon: "book", label: "490h de carga horária" },
];


// Destaque da clínica-escola nas LPs presenciais (pedido da Juliana, 01/12/2026): vídeo do tour pela clínica
// (quadrado no desktop, em pé no celular) e fotos reais de atendimentos enviadas pela NutMed.
const CE = "/img/clinica-escola/";
export function clinicaEscola(
  pacientes: string,
  extra?: string,
  foto: { src: string; alt: string } = { src: `${CE}avaliacao.jpg`, alt: "Avaliação de paciente na clínica-escola" },
): NonNullable<Course["clinic"]> {
  return {
    title: "Você atende pacientes reais na clínica-escola",
    text: `Na pós presencial, você atende ${pacientes} na Clínica NutMed, no Centro do Rio, com supervisão de docente e discussão de cada caso. É a prática que dá segurança para o consultório desde a pós.`,
    bullets: [
      "Atendimento supervisionado por docentes",
      "Discussão de cada caso, da avaliação à conduta",
      ...(extra ? [extra] : []),
      "Aulas práticas no Laboratório de Técnica Dietética",
    ],
    image: `${CE}poster-quadrado.jpg`,
    imageAlt: "Tour pela clínica-escola da NutMed com o Prof. Gustavo Chicaybam",
    video: "/video/clinica-escola-quadrado.mp4",
    videoMobile: "/video/clinica-escola-vertical.mp4",
    imageMobile: `${CE}poster-vertical.jpg`,
    gallery: [
      { src: `${CE}atendimento-1.jpg`, alt: "Alunas atendendo paciente na clínica-escola" },
      { src: `${CE}atendimento-2.jpg`, alt: "Atendimento supervisionado na clínica-escola" },
      { src: `${CE}atendimento-3.jpg`, alt: "Consulta na clínica-escola da NutMed" },
      foto,
    ],
  };
}
