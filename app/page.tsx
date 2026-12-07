import type { Metadata } from "next";
import CatalogHome from "@/components/CatalogHome";
import { catalog } from "@/lib/catalog";
import { HOME_OG, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";
import { ORGANIZATION, SITE_URL } from "@/lib/site";

// Home de materiais.nutmed.com.br: catálogo com todas as pós e MBAs que têm LP (pedido da Juliana, 06/12/2026).
// Antes a raiz redirecionava para /pos-nutricao-de-precisao.
const title = "Pós-graduações e MBAs em Nutrição | NutMed";
const description =
  "Conheça as pós-graduações e MBAs da NutMed para nutricionistas: presencial 3 em 1 no Centro do Rio ou EAD, reconhecidos pelo MEC.";
const image = {
  url: `/og/${HOME_OG.file}`,
  secureUrl: `${SITE_URL}/og/${HOME_OG.file}`,
  ...OG_SIZE,
  type: OG_CONTENT_TYPE,
  alt: title,
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: "/", siteName: "NutMed", locale: "pt_BR", type: "website", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Pós-graduações e MBAs NutMed",
  itemListElement: catalog.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${SITE_URL}${c.href}`,
    name: `${c.title} ${c.highlight}`,
  })),
  publisher: ORGANIZATION,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CatalogHome />
    </>
  );
}
