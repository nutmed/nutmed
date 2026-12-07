import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";

import { SITE_URL } from "@/lib/site";
import AttributionKeeper from "@/components/AttributionKeeper";
import "./bootstrap.min.css";
import "./globals.css";

// Fontes hospedadas no próprio projeto (app/fonts, licença OFL). Antes vinham de
// next/font/google, que baixa do Google a cada build e quebrava o deploy na Vercel.
// Arquivos variáveis (eixo wght), subset latin: cobre todo o português.
const montserrat = localFont({
  src: "./fonts/montserrat-latin-wght.woff2",
  weight: "300 800",
  style: "normal",
  variable: "--font-title",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

const openSans = localFont({
  src: "./fonts/open-sans-latin-wght.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-body",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

// Lettering fino da Mentoria NutMed (mesmo desenho das artes e vídeos da mentoria). Só o título da LP da mentoria usa.
const italiana = localFont({
  src: "./fonts/italiana-regular.ttf",
  weight: "400",
  style: "normal",
  variable: "--font-lettering",
  display: "swap",
  preload: false,
});
// Itálico decorativo (títulos estilizados, ex.: "Curso de atualização").
const playfair = localFont({
  src: "./fonts/playfair-display-latin-wght-italic.woff2",
  weight: "400 900",
  style: "italic",
  variable: "--font-script",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "NutMed | Cursos de Nutrição",
  description: "Pós-graduação, atualização e preparatórios para nutricionistas.",
  // Imagem padrão para páginas sem a sua (cada LP define a própria em /og/<slug>.jpg).
  openGraph: { images: [{ url: "/og/nutmed-pos-graduacoes.jpg", width: 1200, height: 630, type: "image/jpeg" }] },
  applicationName: "NutMed",
  robots: { index: true, follow: true },
  // Evita que o iOS transforme números (CNPJ, datas) em links de telefone.
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#4a2f9a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${montserrat.variable} ${openSans.variable} ${italiana.variable} ${playfair.variable}`}>
      <body>
        {GTM_ID && (
          <>
            <Script id="gtm" strategy="afterInteractive">
              {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
            </Script>
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
              />
            </noscript>
          </>
        )}
        {children}
        <AttributionKeeper />
      </body>
    </html>
  );
}
