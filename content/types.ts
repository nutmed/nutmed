// Estrutura de conteúdo compartilhada por todas as LPs.
// Cada LP nova = um arquivo em content/ + uma pasta em app/<slug>/page.tsx.

export type Stat = { value: string; label: string };

export type ModuleGroup = { icon?: IconName; title: string; summary: string; items: string[] };

export type Feature = { icon: IconName; title: string; text: string; image?: string };

export type IconName =
  | "ribbon"
  | "calendar"
  | "clock"
  | "book"
  | "pin"
  | "users"
  | "video"
  | "live"
  | "play"
  | "clinic"
  | "lab"
  | "chat"
  | "file"
  | "badge"
  | "leaf"
  | "dna"
  | "check"
  | "arrow"
  | "star"
  | "phone"
  | "whatsapp"
  | "globe"
  | "pulse"
  | "bolt"
  | "heart"
  | "venus"
  | "apple"
  | "chart"
  | "shield";

export type Campaign = {
  /** Vira tag no RD Station e parâmetro no dataLayer, ex.: "black-nutmed-2026" */
  slug: string;
  /** Data e hora de fim com fuso, ex.: "2026-11-30T23:59:59-03:00" */
  endsAt: string;
  bar: { text: string; cta: string };
  tape: string;
  ticket: { label: string; text: string };
  formNote: string;
};

export type Coordinator = {
  name: string;
  /** Linha curta abaixo do nome, ex.: "Coordenadora da pós". */
  role: string;
  /** Currículo em tópicos curtos. */
  bio: string[];
  /** Foto quadrada em /public (ex.: /img/coord/jamile-nogueira-2026.jpg). Sem foto, mostra as iniciais. */
  photo?: string;
};

/** Vídeo de depoimento (prova social), vertical 9:16, comprimido para a web (540x960). */
export type Testimonial = { video: string; poster: string; name?: string; role?: string; duration?: string };
/** Seção de depoimentos em vídeo (pedido da NutMED, 08/12/2026): só quando houver vídeo real de aluno. */
export type TestimonialsBlock = { kicker?: string; title: string; intro?: string; items: Testimonial[] };

export type Modality = "presencial" | "ead";

export type Course = {
  slug: string;
  /** Modalidade desta LP. Cada curso tem uma LP presencial e outra EAD (pedido da NutMed, 12/2026). */
  modality?: Modality;
  /** Destaque do Laboratório de Técnica Dietética no topo das LPs presenciais (pedido da NutMed, 12/2026). */
  labHighlight?: string;
  /** Coordenação do curso, mostrada logo depois do hero. */
  coordinator?: Coordinator;
  /**
   * Destaque grande da Clínica Escola (só LPs presenciais), logo depois de "Para quem é".
   * Com `video` (MP4 em /public), mostra o vídeo com `image` de capa; sem ele, só a foto.
   */
  clinic?: {
    /** Selo acima do título. Padrão: "Clínica Escola NutMed". */
    kicker?: string;
    /** Vídeo em pé (9:16) também no computador, sem recorte quadrado. */
    vertical?: boolean;
    title: string;
    text: string;
    bullets: string[];
    /** Capa do vídeo (ou foto, se não houver vídeo). */
    image: string;
    imageAlt: string;
    /** Vídeo quadrado (desktop). MP4 em /public/video. */
    video?: string;
    /** Versão em pé (9:16) para o celular, com a sua capa. */
    videoMobile?: string;
    imageMobile?: string;
    /** Fotos reais da Clínica Escola, em mosaico abaixo (4 fica melhor). */
    gallery?: { src: string; alt: string }[];
    /** false esconde a planta da Clínica-Escola (cursos sem atendimento a pacientes, ex.: Terapia Alimentar e Oncologia). */
    plan?: boolean;
  };
  /** Frase sobre o restante do corpo docente, abaixo da coordenação. */
  facultyNote?: string;
  /**
   * Tema dos elementos decorativos. "herbs" (padrão): ramos de ervas e folhas de vidro.
   * "clinical": estetoscópio, coração com batimento e soro em traço fino, cruz e coração de vidro.
   * "sport": cronômetro, tênis de corrida e squeeze em traço fino, halter e raio de vidro.
   * "maternal": mamadeira, chupeta e chocalho em traço fino, coração e gota de leite de vidro.
   * "woman": símbolo feminino com broto, espelho de mão e fita métrica em traço fino, símbolo feminino e flor de vidro.
   * "feeding": pratinho infantil com carinha, toque de chef e colher infantil em traço fino, maçã e coração de vidro.
   * "onco": laço da conscientização, mãos acolhendo um coração e hélice de DNA em traço fino, laço e coração de vidro.
   * "quality": lupa sobre uma gota, placa de Petri e tubo de ensaio em traço fino, escudo com check e gota de vidro.
   * "exam": folha de gabarito, caderno com marca-texto e lápis em traço fino, símbolo de % e selo de aprovado de vidro.
   * "supplement": frasco conta-gotas, cápsulas com gotas e colher dosadora em traço fino, cápsula e gota de vidro.
   * "management": prancheta com checklist, cloche de serviço e termômetro de alimentos em traço fino, gráfico de barras e cloche de vidro.
   * "mentoring": bússola, balão de conversa e caderno com o plano de carreira em traço fino, estrela e balão de vidro.
   */
  theme?: "herbs" | "clinical" | "sport" | "maternal" | "onco" | "woman" | "feeding" | "management" | "quality" | "mentoring" | "exam" | "supplement";
  /**
   * "mba": textos no masculino ("Reconhecido pelo MEC", "condições do MBA"). Padrão: pós-graduação.
   * "mentoria": Mentoria NutMed (não é pós: sem MEC, título com o lettering fino em ciano das artes da mentoria).
   * "atualizacao": curso curto de atualização (não é pós): sem selo MEC, sem Laboratório no topo, kicker do hero = hero.eyebrow.
   * "preparatorio": curso livre preparatório; sem selo do MEC e sem faixa do laboratório; o hero usa o campo `prep` (PrepLanding).
   */
  program?: "mba" | "mentoria" | "preparatorio" | "atualizacao";
  /**
   * "light": versão clara (lilás claro das artes novas de 12/2026), usada nas LPs de atualização para
   * diferenciar das pós. Padrão: roxo escuro.
   */
  look?: "light";
  /** Data de início para o selo de vidro do CTA final, ex.: "13 de março" */
  startLabel?: string;
  /**
   * Compra direta (só onde a NutMED pediu preço na LP: atualizações presenciais, 2026-12-07).
   * Mostra o investimento e o botão de compra. Sem checkoutUrl, o botão leva ao formulário.
   */
  purchase?: { price: string; value: number; note?: string; checkoutUrl?: string };
  /** Foto de fundo (desfocada) do CTA final */
  ctaImage?: string;
  /** Identificador da conversão no RD Station (aparece no histórico do lead). */
  rdConversionId: string;
  seo: { title: string; description: string };
  /**
   * Textos da imagem de compartilhamento (WhatsApp/redes).
   * Campos vazios usam o hero (eyebrow, title, highlight, início e selos).
   * `image` é a foto suave no fundo (JPEG ou PNG em /public, nunca WebP/AVIF): use uma versão mínima e
   * desfocada do hero em /img/og/ (ver CLAUDE.md), senão o PNG passa de 300 KB. Sem ela, só o degradê roxo.
   */
  og?: { kicker?: string; title?: string; highlight?: string; footer?: string; image?: string };
  /** Texto das fitas cruzadas do CTA final quando não há campanha no ar. */
  tape: string;
  /** Campanha com data de fim (ex.: Black NutMed). Depois de endsAt a LP volta sozinha para a versão fixa. */
  campaign?: Campaign;
  /**
   * Selo giratório ao lado do título do hero. Sem este campo usa o selo "Pacientes reais / Clínica Escola".
   * `false` esconde o selo.
   */
  badge?: { ring: string; strong: string; text: string; label: string } | false;
  /** Onde o selo giratório fica no card do hero. "bottom" o leva para o canto de baixo, quando a foto tem um rosto no canto de cima. */
  badgePosition?: "top" | "bottom";
  /** Título da seção de diferenciais. */
  featuresTitle?: string;
  /** Mostra todos os diferenciais como cards iguais lado a lado (4 em linha no desktop). */
  featuresGrid?: boolean;
  // Mentoria: a jornada encontro a encontro (escada do diploma à carreira clínica).
  /** Depoimentos em vídeo, antes do CTA final. */
  testimonials?: TestimonialsBlock;
  journey?: { title: string; text: string; place?: string }[];
  /** Círculo de vidro do CTA final: tipo de pós e nome curto do curso. */
  cta?: { pill: string; title: string; highlight: string; /** Linha abaixo do título (sem data). Padrão: "Reconhecida pelo MEC". */ note?: string };
  hero: {
    eyebrow: string;
    /** Linha acima do card do título, ex.: Modalidade **3** em 1. Sem ela, mostra "Modalidade 3 em 1". */
    modality?: { before?: string; strong: string; after?: string };
    title: string;
    highlight: string;
    subtitle: string;
    chips: { icon: IconName; label: string }[];
    seals: string[];
    image?: string;
    imageAlt?: string;
    /** Enquadramento da foto quando ela é cortada (CSS object-position), ex.: "85% 50%". */
    imagePosition?: string;
  };
  stats: Stat[];
  /** Faixa animada de temas logo abaixo dos números. */
  topics?: string[];
  audience: { title: string; intro: string; bullets: string[] };
  hook?: {
    kicker: string;
    title: string;
    text: string;
    icon?: IconName;
    stat?: Stat;
    /** Infográfico em linha (ex.: distâncias de prova 5 km → Ultra) no lugar do número grande. */
    scale?: { steps: string[]; label: string };
  };
  modules: { title: string; intro: string; groups: ModuleGroup[] };
  /** Modalidades lado a lado (ex.: presencial e online). Aparece depois do conteúdo; no celular vira lista. */
  formats?: {
    title: string;
    intro?: string;
    items: { icon: IconName; tag: string; title: string; text: string; facts: string[] }[];
  };
  features: Feature[];
  modes: { icon: IconName; title: string }[];
  pendingNotes: string[];
  /**
   * Seções extras do preparatório no layout das pós (mesma identidade): faixa de resultados no lugar da faixa de temas,
   * trilha de estudo em 4 passos e bônus em formato de vale-bolsa (o ticket dos posts da NutMED).
   */
  prep?: {
    /** Título do hero em três partes: a do meio leva o grifo de marca-texto. */
    headline: [string, string, string];
    /** Frases da faixa de resultados logo abaixo do hero. */
    proof: string[];
    steps: { icon: IconName; title: string; text: string }[];
    bonus: { big: string; label: string; title: string; text: string; items: string[] };
    /** Legenda da ilustração das apostilas, ex.: "Apostilas impressas entregues em cada módulo". */
    apostilaNote: string;
  };
};

/** Endereço antigo de um curso (antes da divisão em presencial e EAD): vira uma página de escolha. */
export type CourseChooser = {
  slug: string;
  /** "preparatorio": textos do preparatório no lugar de "pós" (kicker, título e botões). */
  program?: "preparatorio";
  theme?: Course["theme"];
  title: string;
  highlight: string;
  intro: string;
  image: string;
  imageAlt: string;
  seo: { title: string; description: string };
  og: { kicker: string; title: string; highlight: string; footer: string; image?: string };
  options: Course[];
};

/** Palestrante de evento: foto quadrada em /public, minicurrículo de uma linha e tema da palestra. */
export type Speaker = { name: string; photo: string; bio: string; talk: string; time: string };

/**
 * LP de evento (simpósio) com identidade própria: hero escuro com a foto da plateia, lettering do evento,
 * pílula da data, formulário em formato de ingresso, palestrantes, programação do dia e CTA final.
 * Sem preço nem lotes.
 */
export type EventPage = {
  slug: string;
  /** Nome oficial do evento (JSON-LD e textos). */
  name: string;
  /** Identificador da conversão no RD Station (sem data). */
  rdConversionId: string;
  seo: { title: string; description: string };
  og: { image: string };
  /** Data e horários no formato ISO, para o JSON-LD. */
  startDate: string;
  endDate: string;
  venue: { name: string; street: string; district: string; city: string; region: string };
  hero: {
    eyebrow: string;
    /** Lettering do evento em duas linhas. */
    title: [string, string];
    weekday: string;
    date: string;
    hours: string;
    place: string;
    subtitle: string;
    image: string;
    imageAlt: string;
  };
  facts: { icon: IconName; value: string; label: string }[];
  audience: { title: string; bullets: string[]; topics: string[]; certificate: string };
  speakersTitle: string;
  speakers: Speaker[];
  /** Pausas da programação (credenciamento, coffee, almoço...). As palestras vêm de `speakers`. */
  breaks: { time: string; title: string }[];
  /**
   * Compra no site da NutMed (WooCommerce): os CTAs principais levam a `url` com as UTMs padrão,
   * substituídas pelas UTMs que vierem na URL da LP. O clique dispara begin_checkout no dataLayer.
   */
  checkout: { url: string; itemId: string; itemName: string; utm: Record<string, string> };
  /** Teaser em vídeo logo depois do topo (MP4 720p com faststart e o poster em /public/video). */
  teaser?: { src: string; poster: string; title: string; label: string };
  /** Mapa do local (embed do Google Maps) junto do ingresso final. */
  map: { embed: string; link: string; title: string };
  /** Perguntas frequentes no fim da página (no lugar do formulário, pedido da Juliana em 02/12/2026). */
  faq: { q: string; a: string; links?: { label: string; href: string }[] }[];
  /** Faixa vibrante (degradê violeta sobre foto) entre a programação e o formulário final. */
  band: { image: string; text: string };
  tape: string;
};
