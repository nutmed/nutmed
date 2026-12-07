import type { Course, CourseChooser } from "@/content/types";
import * as precisao from "@/content/pos-nutricao-de-precisao";
import * as clinica from "@/content/pos-nutricao-clinica";
import * as esportiva from "@/content/pos-nutricao-esportiva";
import * as materno from "@/content/pos-nutricao-materno-infantil";
import * as onco from "@/content/pos-nutricao-oncologia";
import * as mulher from "@/content/pos-nutricao-saude-da-mulher";
import * as terapia from "@/content/pos-terapia-alimentar";
import * as mbaUan from "@/content/mba-gestao-de-uan";
import * as mbaQualidade from "@/content/mba-gestao-da-qualidade";
import { projetoTrainee } from "@/content/projeto-trainee";
import * as mentoria from "@/content/mentoria-nutricionistas";
import * as preparatorio from "@/content/preparatorio-residencias";
import * as updPeriodizacao from "@/content/atualizacao-periodizacao-corrida";
import * as updDiabetes from "@/content/atualizacao-diabetes-360";

// Catálogo da home (materiais.nutmed.com.br/): um card por curso que já tem LP.
// Cursos com presencial e EAD levam para a página de escolha e mostram um botão para cada LP.
// Curso novo: crie a LP (lib/courses.ts) e acrescente aqui. O Simpósio é evento e fica fora.
export type CatalogItem = {
  key: string;
  /** "pos" e "mba" ficam na grade principal; os outros grupos ganham seção própria na home (CatalogHome). */
  group: "pos" | "mba" | "pratica" | "mentoria" | "preparatorio" | "atualizacao";
  title: string;
  highlight: string;
  blurb: string;
  image: string;
  imageAlt: string;
  /** Link principal do card (página de escolha ou a única LP). */
  href: string;
  options: { label: string; href: string; modality: "presencial" | "ead" }[];
  /** Texto do botão quando o card tem uma só LP. Padrão: "Conhecer a pós" / "Conhecer o MBA". */
  cta?: string;
};

const label = (c: Course) =>
  c.program === "atualizacao"
    ? c.modality === "presencial"
      ? "Presencial ou online"
      : "Online"
    : c.modality === "presencial"
      ? "Presencial 3 em 1"
      : "EAD";
const opts = (...cs: Course[]) =>
  cs.map((c) => ({ label: label(c), href: `/${c.slug}`, modality: c.modality ?? "presencial" }));

function fromChooser(key: string, ch: CourseChooser, blurb: string): CatalogItem {
  return {
    key,
    group: ch.program ?? "pos",
    title: ch.title,
    highlight: ch.highlight,
    blurb,
    image: ch.image,
    imageAlt: ch.imageAlt,
    href: `/${ch.slug}`,
    options: opts(...ch.options),
  };
}

function fromCourse(key: string, c: Course, blurb: string, title?: { title: string; highlight: string }): CatalogItem {
  return {
    key,
    group: c.program === "mba" ? "mba" : c.program === "atualizacao" ? "atualizacao" : "pos",
    title: title?.title ?? c.hero.title,
    highlight: title?.highlight ?? c.hero.highlight,
    blurb,
    image: c.hero.image ?? "/img/consult-provisoria.jpg",
    imageAlt: c.hero.imageAlt ?? "",
    href: `/${c.slug}`,
    options: opts(c),
  };
}

export const catalog: CatalogItem[] = [
  fromChooser(
    "precisao",
    precisao.posNutricaoDePrecisaoEscolha,
    "Suplementos, compostos ortomoleculares e fitoterápicos prescritos com segurança, de acordo com cada paciente.",
  ),
  fromChooser(
    "clinica",
    clinica.posNutricaoClinicaEscolha,
    "Terapia nutricional com segurança, do leito hospitalar ao consultório, com base em bioquímica e exames.",
  ),
  fromChooser(
    "esportiva",
    esportiva.posNutricaoEsportivaEscolha,
    "Avaliação, prescrição e suplementação de quem treina por saúde a atletas de alto rendimento.",
  ),
  fromChooser(
    "materno",
    materno.posNutricaoMaternoInfantilEscolha,
    "As 5 fases, da pré-concepção e da gestação à amamentação, à infância e à adolescência.",
  ),
  fromChooser(
    "oncologia",
    onco.posNutricaoOncologiaEscolha,
    "O paciente oncológico em todas as fases, da prevenção ao tratamento e aos cuidados paliativos.",
  ),
  fromCourse(
    "saude-da-mulher",
    mulher.posNutricaoSaudeDaMulher,
    "A mulher em todas as fases da vida, da puberdade à menopausa, com emagrecimento e estética no mesmo curso.",
  ),
  fromCourse(
    "terapia-alimentar",
    terapia.posTerapiaAlimentar,
    "Seletividade e dificuldades alimentares na infância, do perfil sensorial à cozinha terapêutica.",
    { title: "Pós em", highlight: "Terapia Alimentar" },
  ),
  fromCourse(
    "mba-uan",
    mbaUan.mbaGestaoDeUan,
    "A UAN como um negócio: cardápio, compras, custos, equipe e qualidade, de restaurantes a hospitais e escolas.",
  ),
  fromCourse(
    "mba-qualidade",
    mbaQualidade.mbaGestaoDaQualidade,
    "Do APPCC ao laudo de laboratório: qualidade e segurança dos alimentos em UAN, indústria, consultoria e vigilância.",
  ),
  // Projeto Trainee (prática supervisionada na Clínica-Escola): seção "Prática supervisionada" da home.
  {
    key: "trainee",
    group: "pratica",
    title: "Projeto",
    highlight: "Trainee",
    blurb: "Prática supervisionada com pacientes reais na Clínica-Escola NutMed: 50h com certificado, em 6 encontros.",
    image: projetoTrainee.hero.image,
    imageAlt: projetoTrainee.hero.imageAlt,
    href: `/${projetoTrainee.slug}`,
    options: [{ label: "Presencial", href: `/${projetoTrainee.slug}`, modality: "presencial" }],
  },
  // Mentoria NutMed: seção própria na home (CatalogHome EXTRA_GROUPS).
  {
    ...fromCourse(
      "mentoria",
      mentoria.mentoriaNutricionistas,
      "Dois meses de encontros ao vivo com a mentora, casos clínicos e um plano de carreira para começar a atender com segurança.",
      { title: "Mentoria NutMed", highlight: "do diploma à carreira clínica" },
    ),
    group: "mentoria",
    options: [{ label: "Online ao vivo", href: `/${mentoria.mentoriaNutricionistas.slug}`, modality: "ead" }],
    cta: "Conhecer a mentoria",
  },
  fromChooser(
    "preparatorio",
    preparatorio.preparatorioResidenciasEscolha,
    "Residência em Nutrição e concursos: apostilas com o que mais cai, provas anteriores e simulados corrigidos pelos professores.",
  ),
  // Cursos de atualização presenciais: seção "Cursos de atualização" da home.
  fromCourse(
    "atualizacao-periodizacao",
    updPeriodizacao.atualizacaoPeriodizacaoCorrida,
    "Presencial ou ao vivo: periodização nutricional do corredor, da curta distância ao ultramaratonista, com casos clínicos.",
  ),
  fromCourse(
    "atualizacao-diabetes",
    updDiabetes.atualizacaoDiabetes360,
    "Presencial ou ao vivo: estratégias nutricionais na prática para o paciente com diabetes, da avaliação ao acompanhamento.",
  ),
];
