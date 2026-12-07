// Planta ilustrada da Clínica-Escola com hotspots (pedido da Juliana, 07/12/2026).
// Gerada por build.py em /mnt/project-files/nutmed-ilustracao-clinica-escola/ (planta-desktop.svg e planta-mobile.svg).
// No celular a planta é a mesma sala girada 90°: clínica em cima, sala de observação embaixo, separadas pelo espelho.
// Coordenadas dos pontos no viewBox de cada SVG.
export type PlanView = { w: number; h: number; pins: [number, number, number][] };

export const PLAN_DESKTOP: PlanView = { w: 1568, h: 702, pins: [[348.0, 206.0, 1], [586.0, 206.0, 2], [518.0, 494.0, 3], [468.0, 272.0, 4], [274.0, 430.0, 5], [970.0, 176.0, 6], [1414.0, 546.0, 7]] };
export const PLAN_MOBILE: PlanView = { w: 652, h: 1788, pins: [[486.0, 458.0, 1], [486.0, 696.0, 2], [198.0, 628.0, 3], [420.0, 578.0, 4], [262.0, 384.0, 5], [516.0, 1080.0, 6], [146.0, 1524.0, 7]] };

export const PLAN_CARDS: { n: number; title: string; text: string }[] = [
  { n: 1, title: "Participante conduz a consulta", text: "Você atende do início ao fim, da anamnese à conduta." },
  { n: 2, title: "Docente supervisiona ao lado", text: "Docentes com mestrado ou doutorado acompanham cada etapa." },
  { n: 3, title: "Paciente real", text: "Consultas de verdade, não simulações." },
  { n: 4, title: "Software de atendimento", text: "Prontuário e plano alimentar no Webdiet." },
  { n: 5, title: "Avaliação corporal completa", text: "Bioimpedância Biodynamics, balanças, adipômetro e fita métrica." },
  { n: 6, title: "Turma acompanha em tempo real", text: "A turma assiste à consulta enquanto ela acontece." },
  { n: 7, title: "Som integrado", text: "A turma ouve e discute as condutas ao vivo, sem invadir o espaço do paciente." },
];
