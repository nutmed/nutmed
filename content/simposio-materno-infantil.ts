import type { EventPage } from "./types";

// Simpósio NutMed de Nutrição Materno-Infantil 2027. Dados de nutmed.com.br/cursos/simposio-materno-infantil/
// e das artes oficiais do evento (12/2026). Identidade própria, diferente das LPs de pós (pedido da Juliana).
// Sem preço, lotes ou descontos. Fotos dos palestrantes: site da NutMed, recortadas em 320x320.
// PENDENTE: confirmar o sobrenome da Alana (programação e arte dizem "Barroco"; a ficha de docente diz "Mello").

const P = "/img/simposio/palestrantes/";

export const simposioMaternoInfantil: EventPage = {
  slug: "simposio-materno-infantil-2027",
  name: "Simpósio NutMed de Nutrição Materno-Infantil 2027",
  rdConversionId: "Simpósio Materno-Infantil",
  seo: {
    title: "Simpósio NutMed de Nutrição Materno-Infantil 2027 | 26 de junho · Rio de Janeiro",
    description:
      "Sábado, 26 de junho de 2027, no Rio: 11 palestrantes em fertilidade, gestação, amamentação e infância. Para nutricionistas, médicos e estudantes.",
  },
  og: { image: "/img/og/simposio-og.jpg" },
  startDate: "2027-06-26T08:00:00-03:00",
  endDate: "2027-06-26T19:00:00-03:00",
  venue: {
    name: "Centro de Convenções Hotel Vila Galé",
    street: "Rua do Riachuelo, 124",
    district: "Centro",
    city: "Rio de Janeiro",
    region: "RJ",
  },
  hero: {
    eyebrow: "Simpósio",
    title: ["Nutrição", "Materno-Infantil"],
    weekday: "Sábado",
    date: "26/06/2027",
    hours: "Das 8h às 19h",
    place: "Hotel Vila Galé · Rio de Janeiro",
    subtitle:
      "Atualização em fertilidade, gestação, amamentação e infância com palestrantes de referência, unindo evidência científica e prática clínica.",
    image: "/img/simposio/plateia.jpg",
    imageAlt: "Plateia do Simpósio NutMed reunida no auditório",
  },
  facts: [
    // Sem data nem local aqui: eles aparecem só no topo e no ingresso final (pedido da Juliana, 01/12/2026).
    { icon: "clock", value: "Das 8h às 19h", label: "um dia de imersão" },
    { icon: "users", value: "11 palestrantes", label: "de referência na área" },
    { icon: "heart", value: "Da fertilidade à infância", label: "gestação, lactação, introdução alimentar e pediatria" },
    { icon: "badge", value: "Certificado", label: "para nutricionistas e estudantes de Nutrição" },
  ],
  audience: {
    title: "Para quem é o simpósio",
    bullets: [
      "Nutricionistas que atuam ou querem atuar na saúde materno-infantil",
      "Médicos que acompanham tentantes, gestantes, lactantes e crianças",
      "Estudantes de Nutrição e de Medicina que querem se aproximar da área",
    ],
    topics: ["Fertilidade", "Gestação de risco", "Amamentação", "Introdução alimentar", "Terapia alimentar", "Neurodesenvolvimento"],
    certificate: "Certificado de participação para nutricionistas e estudantes de Nutrição.",
  },
  speakersTitle: "Quem vai estar no palco",
  speakers: [
    { time: "8h30", name: "Jamile Nogueira", photo: `${P}jamile-nogueira.jpg`, bio: "Profa. Dra., mestre pela UFRJ e doutora pela Fiocruz/ENSP", talk: "Proteína na gestação e crescimento intrauterino restrito" },
    { time: "9h15", name: "Mariana Catta-Preta", photo: `${P}mariana-catta-preta.jpg`, bio: "Doutora pela UERJ, coordenadora da pós em Terapia Alimentar", talk: "Picky eater: o que é fisiológico e o que pede intervenção" },
    { time: "10h30", name: "Débora Marques", photo: `${P}debora-marques.jpg`, bio: "Pós-graduada em Saúde Materno-Infantil pela UFRJ", talk: "Introdução alimentar no prematuro e sinais de prontidão" },
    { time: "11h15", name: "Bianca Innocêncio", photo: `${P}bianca-innocencio.jpg`, bio: "Mestre pela UFF, coordenadora da pós em Saúde da Mulher", talk: "Análogos de GLP-1 e fertilidade feminina" },
    { time: "13h30", name: "Gisele Seabra", photo: `${P}gisele-seabra.jpg`, bio: "Hospital Naval Marcílio Dias, mestre pela UFRJ", talk: "Nutrição no diabetes gestacional" },
    { time: "14h15", name: "Yghor Santos", photo: `${P}yghor-santos.jpg`, bio: "Nutricionista pediátrico, especialista pela NutMed", talk: "Desafios em nutrição pediátrica: casos de sucesso" },
    { time: "15h20", name: "Mayara Aguiar", photo: `${P}mayara-aguiar.jpg`, bio: "Mestre em Nutrição Clínica pela UFRJ", talk: "Ômega-3 e colina no neurodesenvolvimento fetal" },
    { time: "16h05", name: "Alana Barroco", photo: `${P}alana-barroco.jpg`, bio: "Nutricionista pediátrica", talk: "Nutrição e sono no TEA: da melatonina à prescrição" },
    { time: "16h50", name: "Paula Normando", photo: `${P}paula-normando.jpg`, bio: "Profa. Dra. pela UERJ, pós-doutorado pela UFRJ", talk: "Deficiência subclínica de ferro na gestação" },
    { time: "17h35", name: "Elizabeth de Paula", photo: `${P}elizabeth-de-paula.jpg`, bio: "Doutora pelo IFF/Fiocruz, consultora em amamentação", talk: "Suplementação na lactação: o que realmente importa" },
    { time: "18h20", name: "Juliana Marçal", photo: `${P}juliana-marcal.jpg`, bio: "Mestre pelo IESC/UFRJ", talk: "Probióticos na APLV: quais cepas têm evidência" },
  ],
  breaks: [
    { time: "7h45", title: "Credenciamento" },
    { time: "10h", title: "Coffee break" },
    { time: "12h", title: "Almoço" },
    { time: "15h", title: "Intervalo" },
    { time: "19h05", title: "Encerramento" },
  ],
  // Produto 14713 do WooCommerce. Testado em 01/12/2026: o link põe o simpósio no carrinho, mas o site
  // redireciona para /carrinho/ (perdendo as UTMs da URL) e cada clique soma 1 na quantidade. Ver relato.
  checkout: {
    url: "https://nutmed.com.br/checkout/?add-to-cart=14713",
    itemId: "14713",
    itemName: "Simpósio Materno-Infantil",
    utm: { utm_source: "lp", utm_medium: "materiais", utm_campaign: "simposio-materno-infantil-2027" },
  },
  band: {
    image: "/img/materno-gestante-consulta.jpg",
    text: "Evidência científica e prática clínica para quem cuida de mães, bebês e crianças, reunidas num só auditório.",
  },
  tape: "Vagas limitadas",
};
