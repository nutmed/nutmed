import type { Testimonial, TestimonialsBlock } from "./types";

// Vídeos de depoimento enviados pela NutMED (pasta do Drive, 08/12/2026). Comprimidos para 540x960 (H.264, até ~4 MB)
// com capa em JPEG. Só entram LPs que têm vídeo real de aluno (decisão da Juliana, 08/12/2026).
const v = (file: string, extra: Omit<Testimonial, "video" | "poster"> = {}): Testimonial => ({
  video: `/video/depoimentos/${file}.mp4`,
  poster: `/img/depoimentos/${file}.jpg`,
  ...extra,
});

export const DEPOIMENTOS_MENTORIA: TestimonialsBlock = {
  kicker: "Quem viveu, conta",
  title: "Quem passou pela mentoria",
  items: [
    v("mentoria-1", { duration: "0:24" }),
    v("mentoria-2", { duration: "0:14" }),
    v("mentoria-3", { duration: "0:16" }),
    v("mentoria-4", { duration: "0:12" }),
  ],
};

export const DEPOIMENTOS_TRAINEE: TestimonialsBlock = {
  kicker: "Quem viveu, conta",
  title: "Quem passou pelo Projeto Trainee",
  intro: "A Isabel conta como o atendimento a pacientes reais, com supervisão de perto, mudou a segurança dela no consultório.",
  items: [v("trainee-isabel", { name: "Isabel Andrade", role: "Projeto Trainee", duration: "0:44" })],
};

export const DEPOIMENTOS_PREPARATORIO: TestimonialsBlock = {
  kicker: "Aprovação de verdade",
  title: "Quem estudou aqui, conta",
  intro: "A Ana Beatriz conta como foi se preparar para a residência com a NutMed.",
  items: [v("prep-ana-beatriz", { name: "Ana Beatriz", role: "Aprovada na residência", duration: "0:59" })],
};

export const DEPOIMENTOS_SAUDE_DA_MULHER: TestimonialsBlock = {
  kicker: "Quem viveu, conta",
  title: "Quem fez a pós conta como foi",
  items: [
    v("saudemulher-debora", { name: "Débora Lima", role: "Aluna da pós", duration: "1:00" }),
    v("saudemulher-monique-lace", { name: "Monique Lace", role: "Pós em Saúde da Mulher", duration: "1:09" }),
  ],
};

export const DEPOIMENTOS_PRECISAO: TestimonialsBlock = {
  kicker: "Quem viveu, conta",
  title: "Ex-alunas contam como foi a pós",
  items: [
    v("precisao-monique", { name: "Monique Barroso", role: "Ex-aluna da pós", duration: "0:48" }),
    v("precisao-rosangela", { name: "Rosangela Lopes", role: "Ex-aluna da pós", duration: "0:56" }),
    v("precisao-viviane", { name: "Viviane Trancoso", role: "Ex-aluna da pós", duration: "0:51" }),
  ],
};
