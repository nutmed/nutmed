import { atualizacaoOnline, BIANCA_INNOCENCIO } from "./atualizacao-shared";

// Fonte: nutmed.com.br/cursos/emagrecimento-feminino/ ("Emagrecimento feminino e estratégias nutricionais"), lida em 07/12/2026.
export const atualizacaoEmagrecimentoFeminino = atualizacaoOnline({
  slug: "atualizacao-emagrecimento-feminino",
  theme: "woman",
  rd: "Atualização Emagrecimento Feminino e Estratégias Nutricionais",
  title: "Emagrecimento Feminino e",
  highlight: "Estratégias Nutricionais",
  short: { title: "Emagrecimento", highlight: "Feminino" },
  seoTitle: "Emagrecimento Feminino e Estratégias Nutricionais",
  seoDescription:
    "Curso online para nutricionistas: emagrecimento da mulher considerando o ciclo hormonal, bioativos, suplementos e estratégias dietéticas, com caso clínico.",
  ogFooter: "Hormônios, bioativos e estratégias dietéticas · Aulas gravadas",
  subtitle:
    "Estratégias para o emagrecimento da mulher que levam em conta o ciclo hormonal, da SPM à menopausa, com bioativos, suplementos e um plano alimentar montado em um caso clínico.",
  chip: { icon: "venus", label: "Saúde da mulher" },
  image: "/img/atualizacao-emagrecimento-feminino-capa.jpg",
  imageAlt: "Nutricionista mostrando o plano alimentar no computador para uma paciente sorridente",
  ogImage: "/img/og/emagrecimento-feminino-og.jpg",
  teacher: BIANCA_INNOCENCIO,
  stats: [
    { value: "2", label: "partes: fisiologia e estratégia" },
    { value: "3", label: "estratégias dietéticas comparadas" },
    { value: "1", label: "caso clínico do início ao fim" },
  ],
  topics: ["Tecido adiposo", "Fome e saciedade", "SPM", "SOP", "Climatério", "Termogênicos", "Low carb", "Plant based", "Dieta mediterrânea"],
  audience: {
    title: "Para nutricionistas que atendem mulheres que querem emagrecer",
    intro:
      "Para nutricionistas e estudantes de nutrição que atendem mulheres e querem estratégias mais certeiras, que considerem as alterações hormonais de cada fase da vida.",
    bullets: [
      "Relacionar SPM, SOP e climatério ao sobrepeso e à obesidade",
      "Usar micronutrientes e compostos bioativos a favor do emagrecimento",
      "Escolher entre low carb, plant based e perfil mediterrâneo para cada paciente",
      "Montar o plano alimentar a partir de um caso clínico",
    ],
  },
  hook: {
    icon: "venus",
    kicker: "Hormônios · bioativos · plano alimentar",
    title: "O emagrecimento da mulher tem particularidades",
    text: "Alterações hormonais ao longo do ciclo e da vida mudam a fome, a saciedade e a resposta à dieta. O curso junta fisiologia feminina, ativos moduladores e estratégias dietéticas para chegar a um plano alimentar possível.",
    stat: { value: "14+", label: "anos da professora em saúde da mulher" },
  },
  modulesIntro: "Duas partes, da fisiologia ao plano alimentar. O programa completo você recebe da nossa equipe.",
  modules: [
    { icon: "pulse", title: "Tecido adiposo e obesidade", summary: "Alterações fisiológicas e metabólicas, fome e saciedade e a classificação da obesidade na mulher.", items: [] },
    { icon: "venus", title: "Ciclo feminino", summary: "SPM, síndrome do ovário policístico e climatério: alterações que podem se relacionar ao sobrepeso.", items: [] },
    { icon: "leaf", title: "Bioativos e suplementos", summary: "Antioxidantes, termogênicos, anti-inflamatórios e moduladores de neurotransmissores e da insulina.", items: [] },
    { icon: "apple", title: "Estratégias dietéticas", summary: "Low carb, plant based e dieta com perfil mediterrâneo aplicadas ao emagrecimento feminino.", items: [] },
    { icon: "chat", title: "Caso clínico", summary: "Planejamento do plano alimentar focado na perda de peso, montado com a turma.", items: [] },
  ],
  featuresTitle: "Da fisiologia feminina ao plano alimentar",
  features: [
    { icon: "venus", title: "Olhar para a mulher", text: "Estratégias pensadas para as alterações hormonais de cada fase da vida." },
    { icon: "chat", title: "Caso clínico", text: "Plano alimentar montado passo a passo, do jeito que acontece no consultório." },
  ],
});
