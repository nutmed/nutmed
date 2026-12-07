import { atualizacaoOnline } from "./atualizacao-shared";

// Fonte: nutmed.com.br/cursos/nutricao-na-modulacao-do-ciclo-menstrual-2-3/ ("Nutrição na Modulação do Ciclo Menstrual"),
// lida em 07/12/2026. O site não informa quem dá o curso: sem card de professora até a NutMED confirmar.
export const atualizacaoCicloMenstrual = atualizacaoOnline({
  slug: "atualizacao-ciclo-menstrual",
  theme: "woman",
  rd: "Atualização Nutrição na Modulação do Ciclo Menstrual",
  title: "Nutrição na Modulação do",
  highlight: "Ciclo Menstrual",
  seoTitle: "Nutrição na Modulação do Ciclo Menstrual",
  seoDescription:
    "Curso online para nutricionistas: fisiologia do ciclo menstrual, síndrome pré-menstrual e tratamento nutricional, com suplementação e ativos estudados.",
  ogFooter: "SPM, suplementação e ativos · Aulas gravadas",
  subtitle:
    "Entenda cada fase do ciclo e a síndrome pré-menstrual para orientar alimentação, suplementação e ativos que ajudam a melhorar os sintomas.",
  chip: { icon: "venus", label: "Saúde da mulher" },
  image: "/img/atualizacao-ciclo-menstrual-capa.jpg",
  imageAlt: "Mulher sorrindo e mostrando o calendário do ciclo menstrual",
  ogImage: "/img/og/ciclo-menstrual-og.jpg",
  stats: [
    { value: "4", label: "fases do ciclo" },
    { value: "SPM", label: "classificação e sintomas" },
    { value: "100%", label: "online, com aulas gravadas" },
  ],
  topics: ["Fase folicular", "Ovulação", "Fase lútea", "SPM", "Cólicas", "Retenção de líquidos", "Humor", "Suplementação"],
  audience: {
    title: "Para nutricionistas que cuidam da saúde da mulher",
    intro:
      "Para nutricionistas e estudantes de nutrição que atendem mulheres com queixas ligadas ao ciclo menstrual e querem uma conduta nutricional segura.",
    bullets: [
      "Entender a fisiologia de cada fase do ciclo menstrual",
      "Reconhecer a síndrome pré-menstrual, as suas classificações e sintomas",
      "Montar o tratamento nutricional para melhorar os sintomas",
      "Conhecer a suplementação e os ativos estudados para a SPM",
    ],
  },
  hook: {
    icon: "venus",
    kicker: "Fases do ciclo · SPM · conduta",
    title: "Cada fase do ciclo pede uma orientação",
    text: "Conhecer as fases do ciclo ajuda na hora de dar as recomendações nutricionais. O curso vai da fisiologia à síndrome pré-menstrual e ao que a nutrição pode fazer pelos sintomas.",
    stat: { value: "SPM", label: "do diagnóstico à conduta" },
  },
  modulesIntro: "Da fisiologia do ciclo ao tratamento da SPM. O programa completo você recebe da nossa equipe.",
  modules: [
    { icon: "venus", title: "Fisiologia do ciclo", summary: "Menstruação, fase folicular, ovulação e fase lútea.", items: [] },
    { icon: "pulse", title: "Síndrome pré-menstrual", summary: "Fisiopatologia, classificação, queixas e principais sintomas.", items: [] },
    { icon: "apple", title: "Tratamento nutricional", summary: "Alimentação para aliviar os sintomas da SPM.", items: [] },
    { icon: "check", title: "Suplementação e ativos", summary: "Suplementos e ativos estudados para a melhora dos sintomas.", items: [] },
  ],
  featuresTitle: "Saúde da mulher, fase a fase",
  features: [
    { icon: "venus", title: "Foco na SPM", text: "Da classificação dos sintomas à conduta nutricional." },
    { icon: "check", title: "Suplementação", text: "Ativos e suplementos estudados para aliviar os sintomas." },
  ],
  pendingNotes: ["Confirmar quem dá o curso (o site não informa)"],
});
