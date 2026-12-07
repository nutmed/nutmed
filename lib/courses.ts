import type { Course, CourseChooser, EventPage } from "@/content/types";
import * as precisao from "@/content/pos-nutricao-de-precisao";
import * as clinica from "@/content/pos-nutricao-clinica";
import * as esportiva from "@/content/pos-nutricao-esportiva";
import * as materno from "@/content/pos-nutricao-materno-infantil";
import * as onco from "@/content/pos-nutricao-oncologia";
import * as mulher from "@/content/pos-nutricao-saude-da-mulher";
import * as terapia from "@/content/pos-terapia-alimentar";
import * as mbaUan from "@/content/mba-gestao-de-uan";
import * as updPeriodizacao from "@/content/atualizacao-periodizacao-corrida";
import * as updDiabetes from "@/content/atualizacao-diabetes-360";
import * as mbaQualidade from "@/content/mba-gestao-da-qualidade";
import * as mentoria from "@/content/mentoria-nutricionistas";
import * as preparatorio from "@/content/preparatorio-residencias";
import { simposioMaternoInfantil } from "@/content/simposio-materno-infantil";
import { projetoTrainee, type TraineePage } from "@/content/projeto-trainee";

// Lista única das LPs. Desde 12/2026 cada curso tem uma LP presencial (<slug>-presencial) e outra EAD (<slug>-ead);
// o endereço antigo (<slug>) virou uma página de escolha. O sitemap e as imagens de compartilhamento
// (/og/<slug>.jpg) saem destas listas.
export const courses: Course[] = [
  precisao.posNutricaoDePrecisaoPresencial,
  precisao.posNutricaoDePrecisaoEad,
  clinica.posNutricaoClinicaPresencial,
  clinica.posNutricaoClinicaEad,
  esportiva.posNutricaoEsportivaPresencial,
  esportiva.posNutricaoEsportivaEad,
  materno.posNutricaoMaternoInfantilPresencial,
  materno.posNutricaoMaternoInfantilEad,
  onco.posNutricaoOncologiaPresencial,
  onco.posNutricaoOncologiaEad,
  // Saúde da Mulher: só presencial 3 em 1, uma única LP (sem EAD e sem página de escolha).
  mulher.posNutricaoSaudeDaMulher,
  // Terapia Alimentar: só presencial 3 em 1, uma única LP (sem EAD e sem página de escolha).
  terapia.posTerapiaAlimentar,
  // MBA em Gestão de Negócios de Alimentação e Nutrição (Gestão de UAN): só EAD, uma única LP.
  mbaUan.mbaGestaoDeUan,
  // MBA em Gestão da Qualidade e Segurança de Alimentos: só EAD, uma única LP.
  mbaQualidade.mbaGestaoDaQualidade,
  // Mentoria NutMed: do diploma à carreira clínica (não é pós; online ao vivo + encontro final presencial).
  mentoria.mentoriaNutricionistas,
  // Preparatório para Concursos e Residências (curso livre): presencial 3 em 1 e EAD.
  preparatorio.preparatorioResidenciasPresencial,
  preparatorio.preparatorioResidenciasEad,
  // Cursos de atualização PRESENCIAIS (não são pós; as online não têm LP, decisão da NutMED 2026-12-07).
  updPeriodizacao.atualizacaoPeriodizacaoCorrida,
  updDiabetes.atualizacaoDiabetes360,
];

export const choosers: CourseChooser[] = [
  precisao.posNutricaoDePrecisaoEscolha,
  clinica.posNutricaoClinicaEscolha,
  esportiva.posNutricaoEsportivaEscolha,
  materno.posNutricaoMaternoInfantilEscolha,
  onco.posNutricaoOncologiaEscolha,
  preparatorio.preparatorioResidenciasEscolha,
];

// LPs de eventos (simpósios etc.): também entram no sitemap e ganham /og/<slug>.jpg.
export const events: EventPage[] = [simposioMaternoInfantil];

// Programas de prática (Projeto Trainee): LP própria com a identidade clara das artes; também entram no sitemap
// e ganham /og/<slug>.jpg.
export const programs: TraineePage[] = [projetoTrainee];

export const courseBySlug = (slug: string) => courses.find((c) => c.slug === slug);
export const chooserBySlug = (slug: string) => choosers.find((c) => c.slug === slug);
export const eventBySlug = (slug: string) => events.find((e) => e.slug === slug);
export const programBySlug = (slug: string) => programs.find((p) => p.slug === slug);
