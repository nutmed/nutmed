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
  text: "Videoaulas, apostilas em texto e slides em PDF de cada aula, além do kit pós com brindes personalizados no 1º dia de aula.",
};

export const MATERIAL_EAD: Feature = {
  icon: "file",
  title: "Material de cada aula",
  text: "Videoaulas, apostilas em texto e slides em PDF de cada aula, para estudar e consultar quando quiser.",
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

export const TAPE = "Inscrições abertas · Vagas limitadas";

// Pós EAD: mesma estrutura em todos os cursos. Sem datas de início nas LPs (pedido da NutMED, 01/12/2026).
export const EAD_CHIPS: Course["hero"]["chips"] = [
  { icon: "play", label: "Aulas disponíveis 24 horas" },
  { icon: "globe", label: "EAD, no seu ritmo" },
  { icon: "book", label: "490h de carga horária" },
];


// Destaque da Clínica Escola nas LPs presenciais (pedido da Juliana, 01/12/2026): vídeo do tour pela clínica
// (quadrado no desktop, em pé no celular) e carrossel com fotos reais enviadas pela NutMed.
const CE = "/img/clinica-escola/";
const FOTOS_CLINICA: { src: string; alt: string }[] = [
  ["consulta-1", "Alunas atendendo paciente na Clínica Escola"],
  ["aula-composicao-1", "Aula prática de avaliação física na sala de espelho"],
  ["consulta-2", "Atendimento supervisionado na Clínica Escola"],
  ["aula-avaliacao", "Aula prática com equipamento de avaliação"],
  ["consulta-3", "Consulta na Clínica Escola da NutMed"],
  ["turma-1", "Turma da pós presencial na NutMed"],
  ["avaliacao", "Avaliação de paciente na Clínica Escola"],
  ["pediatria", "Atendimento infantil na Clínica Escola"],
  ["consulta-4", "Alunas e docente em atendimento na Clínica Escola"],
  ["aula-composicao-2", "Aula prática de composição corporal"],
  ["discussao-caso", "Turma acompanhando a discussão de um caso"],
  ["consulta-5", "Atendimento em dupla na Clínica Escola"],
  ["aula-bioimpedancia", "Aula prática de bioimpedância"],
  ["consulta-6", "Paciente em consulta na Clínica Escola"],
  ["pediatria-2", "Atividade com criança durante atendimento"],
  ["turma-2", "Turma reunida depois de uma aula prática"],
  ["consulta-7", "Consultório da Clínica Escola"],
].map(([n, alt]) => ({ src: `${CE}${n}.jpg`, alt }));

/** `primeira`: nome da foto que abre o carrossel (ex.: "pediatria" na Materno-Infantil). */
export const LAB_TD = "Aulas práticas no Laboratório de Técnica Dietética";

export function clinicaEscola(pacientes: string, extra?: string, primeira?: string, lab: string = LAB_TD): NonNullable<Course["clinic"]> {
  const first = FOTOS_CLINICA.find((f) => f.src === `${CE}${primeira}.jpg`);
  return {
    title: "Você atende pacientes reais na Clínica Escola",
    text: `A Clínica Escola NutMed é um ambiente de aprendizado exclusivo das pós presenciais e um diferencial da NutMed. Aqui a prática não é um estágio à parte: você atende ${pacientes}, no Centro do Rio, com supervisão de docente e discussão de cada caso, e essa vivência já está incluída na sua pós, sem custo extra. É a prática que dá segurança para o consultório desde a pós.`,
    bullets: [
      "Exclusiva para quem faz a pós presencial",
      "Incluída na pós, sem custo extra",
      "Atendimento supervisionado por docentes",
      "Discussão de cada caso, da avaliação à conduta",
      ...(extra ? [extra] : []),
      lab,
    ],
    image: `${CE}poster-quadrado.jpg`,
    imageAlt: "Tour pela Clínica Escola da NutMed com o Prof. Gustavo Chicaybam",
    video: "/video/clinica-escola-quadrado.mp4",
    videoMobile: "/video/clinica-escola-vertical.mp4",
    imageMobile: `${CE}poster-vertical.jpg`,
    gallery: first ? [first, ...FOTOS_CLINICA.filter((f) => f !== first)] : FOTOS_CLINICA,
  };
}

/**
 * Bloco de aulas práticas SEM citar atendimento a pacientes reais (pedido da NutMED, 08/12/2026, para
 * Terapia Alimentar e Oncologia: nem sempre é possível atender pelo perfil dos pacientes).
 * Sem vídeo/planta da Clínica Escola; fotos só de aulas práticas e turmas.
 */
export const BADGE_AULAS_PRATICAS = {
  ring: "AULAS PRÁTICAS • PÓS PRESENCIAL • NUTMED •",
  strong: "Aulas",
  text: "práticas",
  label: "Pós presencial com aulas práticas",
};

export function aulasPraticas(lab: string = LAB_TD): NonNullable<Course["clinic"]> {
  const fotos = ["aula-avaliacao", "aula-composicao-2", "turma-1", "aula-bioimpedancia"];
  return {
    kicker: "Aulas práticas",
    title: "A teoria vira prática na sede da NutMed",
    text: "Na pós presencial, você tem aulas práticas na sede da NutMed, no Centro do Rio, com acompanhamento dos docentes. Tudo já incluído na sua pós, sem custo extra.",
    bullets: ["Aulas práticas incluídas na pós, sem custo extra", "Acompanhamento dos docentes", lab],
    image: `${CE}turma-2.jpg`,
    imageAlt: "Turma da pós presencial reunida depois de uma aula prática na NutMed",
    gallery: fotos.map((n) => FOTOS_CLINICA.find((f) => f.src === `${CE}${n}.jpg`)!),
    plan: false,
  };
}
