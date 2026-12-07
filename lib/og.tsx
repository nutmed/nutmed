import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import type { Course, CourseChooser, EventPage } from "@/content/types";
import type { TraineePage } from "@/content/projeto-trainee";

// Imagem de compartilhamento (Open Graph) padrão das LPs: 1200x630, usada no WhatsApp, Instagram, Facebook e LinkedIn.
// REGRA: a imagem de cada LP sai em /og/<slug>.jpg (app/og/[file]/route.ts) via courseOgImage(course). Ver CLAUDE.md.
export const OG_SIZE = { width: 1200, height: 630 };

async function dataUri(publicPath: string, mime: string) {
  const file = await readFile(join(process.cwd(), "public", publicPath.replace(/^\//, "")));
  return `data:${mime};base64,${file.toString("base64")}`;
}

type OgText = { kicker: string; title: string; highlight?: string; footer: string; image?: string };

// O Satori (next/og) só lê JPEG e PNG. Outros formatos ficam sem foto, só com o degradê.
function imageMime(publicPath: string) {
  if (/\.jpe?g$/i.test(publicPath)) return "image/jpeg";
  if (/\.png$/i.test(publicPath)) return "image/png";
  return null;
}

export function ogTextFromCourse(course: Course): OgText {
  return {
    kicker: course.og?.kicker ?? course.hero.eyebrow,
    title: course.og?.title ?? course.hero.title,
    highlight: course.og?.highlight ?? course.hero.highlight,
    footer: course.og?.footer ?? [course.hero.chips[0]?.label, ...course.hero.seals].filter(Boolean).join(" · "),
    // Sem og.image fica só o degradê. Use uma versão pequena (até ~480px) e levemente desfocada da foto do hero.
    image: course.og?.image,
  };
}

export async function renderOgImage({ kicker, title, highlight, footer, image }: OgText) {
  const logo = await dataUri("/img/nutmed-logo-light.svg", "image/svg+xml");
  const mime = image ? imageMime(image) : null;
  const photo = image && mime ? await dataUri(image, mime) : null;

  // Layout centralizado: o conteúdo cabe no quadrado central de 630x630, que o WhatsApp às vezes recorta.
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          background: "linear-gradient(135deg, #4a2f9a 0%, #24124f 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Foto do curso suave no fundo: o degradê roxo por cima (~62-70%) deixa as ervas reconhecíveis. */}
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            width={OG_SIZE.width}
            height={OG_SIZE.height}
            alt=""
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }}
          />
        )}
        {photo && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              display: "flex",
              background: "linear-gradient(135deg, rgba(74, 47, 154, 0.62) 0%, rgba(36, 18, 79, 0.7) 100%)",
            }}
          />
        )}
        {/* Reforço roxo atrás do texto central; as bordas ficam mais leves para as ervas aparecerem. */}
        {photo && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              display: "flex",
              background: "radial-gradient(ellipse 50% 60% at 50% 50%, rgba(36, 18, 79, 0.6) 0%, rgba(36, 18, 79, 0.35) 55%, rgba(36, 18, 79, 0) 100%)",
            }}
          />
        )}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            width: 560,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={136} height={86} alt="" />
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 3, textTransform: "uppercase", opacity: 0.85, marginTop: 26 }}>
            {kicker}
          </div>
          <div style={{ display: "flex", justifyContent: "center", fontSize: 60, fontWeight: 800, lineHeight: 1.08, marginTop: 14 }}>
            {title}
          </div>
          {highlight && (
            <div style={{ display: "flex", justifyContent: "center", fontSize: 44, lineHeight: 1.15, color: "#f47c3c", marginTop: 10 }}>
              {highlight}
            </div>
          )}
          <div style={{ display: "flex", width: 90, height: 6, borderRadius: 3, background: "#f47c3c", marginTop: 26 }} />
          <div style={{ display: "flex", justifyContent: "center", fontSize: 22, opacity: 0.9, marginTop: 20 }}>{footer}</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}

// O PNG direto do Satori com a foto de fundo e o grão passa de 800 KB. Em JPEG (qualidade 84) fica
// visualmente igual e bem abaixo do limite de 300 KB do WhatsApp. O tipo é declarado em OG_CONTENT_TYPE.
export const OG_CONTENT_TYPE = "image/jpeg";

// Grão de papel (mesma textura das postagens do Instagram): ruído monocromático bem leve por cima de tudo.
function grainLayer({ width, height }: typeof OG_SIZE, alpha = 22) {
  const buf = Buffer.alloc(width * height * 4);
  let seed = 7;
  for (let i = 0; i < buf.length; i += 4) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    const v = seed & 0xff;
    buf[i] = buf[i + 1] = buf[i + 2] = v > 127 ? 255 : 0;
    buf[i + 3] = Math.round((Math.abs(v - 127.5) / 127.5) * alpha);
  }
  return sharp(buf, { raw: { width, height, channels: 4 } }).png().toBuffer();
}

async function compressOg(image: ImageResponse) {
  const raw = Buffer.from(await image.arrayBuffer());
  const jpg = await sharp(raw)
    .composite([{ input: await grainLayer(OG_SIZE) }])
    .jpeg({ quality: 84, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { "Content-Type": OG_CONTENT_TYPE } });
}

export async function courseOgImage(course: Course) {
  if (course.program === "mentoria") return mentoriaOgImage(course);
  return compressOg(await renderOgImage(ogTextFromCourse(course)));
}

// Imagem de compartilhamento da Mentoria NutMed: azul-índigo da identidade da mentoria, com a foto do hero suave ao fundo e o lettering
// "Mentoria" em Italiana ciano (identidade das artes da mentoria), pílula com o subtítulo e o rodapé. Tudo no quadrado central.
async function mentoriaOgImage(course: Course) {
  const t = ogTextFromCourse(course);
  const logo = await dataUri("/img/nutmed-logo-light.svg", "image/svg+xml");
  const photo = t.image ? await dataUri(t.image, "image/jpeg") : null;
  const lettering = await readFile(join(process.cwd(), "lib", "og-fonts", "italiana-regular.ttf"));
  const full = { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex" } as const;
  const image = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          background: "linear-gradient(160deg, #2c48a6 0%, #1f2f7a 45%, #121d52 100%)",
          color: "#fff",
          fontFamily: "Montserrat",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {photo && <img src={photo} width={OG_SIZE.width} height={OG_SIZE.height} alt="" style={{ ...full, objectFit: "cover" }} />}
        <div style={{ ...full, background: "linear-gradient(160deg, rgba(44, 72, 166, 0.72) 0%, rgba(31, 47, 122, 0.8) 45%, rgba(18, 29, 82, 0.88) 100%)" }} />
        <div style={{ ...full, background: "radial-gradient(ellipse 38% 55% at 50% 46%, rgba(92,225,230,0.16) 0%, rgba(92,225,230,0) 100%)" }} />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", width: 620 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={104} height={66} alt="" />
          <div style={{ display: "flex", fontFamily: "Italiana", fontSize: 150, lineHeight: 1, color: "#5ce1e6", marginTop: 18 }}>{t.title}</div>
          <div
            style={{
              display: "flex",
              marginTop: 14,
              padding: "10px 26px",
              border: "2px solid #5ce1e6",
              borderRadius: 999,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            {t.highlight}
          </div>
          <div style={{ display: "flex", fontSize: 20, fontWeight: 300, opacity: 0.92, marginTop: 26 }}>{t.footer}</div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Italiana", data: lettering, weight: 400, style: "normal" },
        { name: "Montserrat", data: await ogFont(300), weight: 300, style: "normal" },
        { name: "Montserrat", data: await ogFont(700), weight: 700, style: "normal" },
      ],
    },
  );
  return compressOg(image);
}

export async function chooserOgImage(chooser: CourseChooser) {
  return compressOg(await renderOgImage(chooser.og));
}

// Imagem de compartilhamento do simpósio, com a identidade do evento (artes oficiais): fundo azul-marinho
// de palco com a foto da plateia bem suave, "SIMPÓSIO" fino entre fios, lettering em Montserrat 800,
// pílula da data com contorno branco e local em caixa alta. Tudo dentro do quadrado central de 630x630.
async function ogFont(weight: number) {
  return readFile(join(process.cwd(), "lib", "og-fonts", `montserrat-${weight}.ttf`));
}

export async function eventOgImage(event: EventPage) {
  const logo = await dataUri("/img/nutmed-logo-light.svg", "image/svg+xml");
  const photo = await dataUri(event.og.image, "image/jpeg");
  const rule = { display: "flex", width: 120, height: 2, background: "linear-gradient(90deg, rgba(164,97,235,0), #a461eb)" };
  const image = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          background: "#070b1f",
          color: "#fff",
          fontFamily: "Montserrat",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} width={OG_SIZE.width} height={OG_SIZE.height} alt="" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", background: "linear-gradient(180deg, rgba(7,11,31,0.55) 0%, rgba(7,11,31,0.8) 55%, rgba(7,11,31,0.95) 100%)" }} />
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", background: "radial-gradient(ellipse 45% 75% at 50% 50%, rgba(7,11,31,0.75) 0%, rgba(7,11,31,0) 100%)" }} />
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", background: "radial-gradient(ellipse 40% 60% at 100% 100%, rgba(164,68,229,0.55) 0%, rgba(164,68,229,0) 100%)" }} />
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", background: "radial-gradient(ellipse 40% 60% at 0% 0%, rgba(81,112,216,0.45) 0%, rgba(81,112,216,0) 100%)" }} />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", width: 600 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={112} height={71} alt="" />
          <div style={{ display: "flex", alignItems: "center", marginTop: 18 }}>
            <div style={{ ...rule }} />
            <div style={{ display: "flex", fontSize: 30, fontWeight: 300, letterSpacing: 12, margin: "0 18px 0 30px" }}>SIMPÓSIO</div>
            <div style={{ ...rule, background: "linear-gradient(90deg, #a461eb, rgba(164,97,235,0))" }} />
          </div>
          <div style={{ display: "flex", fontSize: 60, fontWeight: 800, lineHeight: 1.04, marginTop: 10 }}>Nutrição</div>
          <div style={{ display: "flex", fontSize: 60, fontWeight: 800, lineHeight: 1.04 }}>Materno-Infantil</div>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              marginTop: 26,
              padding: "8px 26px 10px",
              border: "2px solid rgba(255,255,255,0.9)",
              borderRadius: 18,
            }}
          >
            <div style={{ display: "flex", fontSize: 20, fontWeight: 300, fontStyle: "italic", marginRight: 12 }}>{event.hero.weekday}</div>
            <div style={{ display: "flex", fontSize: 38, fontWeight: 700 }}>{event.hero.date}</div>
          </div>
          <div style={{ display: "flex", fontSize: 17, fontWeight: 700, letterSpacing: 4, marginTop: 20, opacity: 0.9 }}>
            HOTEL VILA GALÉ · RIO DE JANEIRO
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Montserrat", data: await ogFont(300), weight: 300, style: "normal" },
        { name: "Montserrat", data: await ogFont(300), weight: 300, style: "italic" },
        { name: "Montserrat", data: await ogFont(700), weight: 700, style: "normal" },
        { name: "Montserrat", data: await ogFont(800), weight: 800, style: "normal" },
      ],
    },
  );
  return compressOg(image);
}

// Imagem de compartilhamento da home (catálogo das pós): /og/nutmed-pos-graduacoes.jpg.
// Fundo: mosaico desfocado com as fotos de todos os cursos (nenhum em destaque, pedido da Juliana).
export const HOME_OG = {
  file: "nutmed-pos-graduacoes.jpg",
  text: {
    kicker: "Pós-graduação para nutricionistas",
    title: "Pós-graduações e MBAs",
    highlight: "em Nutrição",
    footer: "Presencial 3 em 1 ou EAD · Reconhecida pelo MEC",
    image: "/img/og/catalogo-og.jpg",
  } satisfies OgText,
};

export async function homeOgImage() {
  return compressOg(await renderOgImage(HOME_OG.text));
}

// Imagem de compartilhamento do Projeto Trainee, com a identidade clara das artes do Trainee: fundo claro com
// as luzes rosa/violeta/ciano/verde bem suaves, foto do hero quase apagada, "PROJETO" fino e "TRAINEE" em
// degradê violeta dentro da caixa de linha branca. Tudo dentro do quadrado central de 630x630.
export async function traineeOgImage(page: TraineePage) {
  const logo = await dataUri("/img/nutmed-logo.svg", "image/svg+xml");
  const photo = await dataUri(page.og.image, "image/jpeg");
  const full = { position: "absolute" as const, top: 0, left: 0, width: "100%", height: "100%", display: "flex" };
  const image = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          background: "#f1eff6",
          color: "#24124f",
          fontFamily: "Montserrat",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} width={OG_SIZE.width} height={OG_SIZE.height} alt="" style={{ ...full, objectFit: "cover", opacity: 0.16 }} />
        <div style={{ ...full, background: "radial-gradient(ellipse 38% 60% at 8% 40%, rgba(226,123,224,0.55) 0%, rgba(226,123,224,0) 100%)" }} />
        <div style={{ ...full, background: "radial-gradient(ellipse 34% 50% at 45% 0%, rgba(138,92,255,0.45) 0%, rgba(138,92,255,0) 100%)" }} />
        <div style={{ ...full, background: "radial-gradient(ellipse 38% 60% at 94% 45%, rgba(45,212,230,0.5) 0%, rgba(45,212,230,0) 100%)" }} />
        <div style={{ ...full, background: "radial-gradient(ellipse 30% 45% at 72% 100%, rgba(108,194,74,0.35) 0%, rgba(108,194,74,0) 100%)" }} />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", width: 620 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={112} height={71} alt="" />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginTop: 22,
              padding: "22px 34px 20px",
              border: "3px solid #ffffff",
              borderRadius: 30,
              background: "rgba(255,255,255,0.18)",
            }}
          >
            <div style={{ display: "flex", fontSize: 34, fontWeight: 300, letterSpacing: 9, marginLeft: 9 }}>PROJETO</div>
            <div
              style={{
                display: "flex",
                fontSize: 96,
                fontWeight: 800,
                letterSpacing: 4,
                lineHeight: 1.05,
                backgroundImage: "linear-gradient(90deg, #24124f, #4b23d6)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              TRAINEE
            </div>
            <div style={{ display: "flex", fontSize: 15, fontWeight: 700, letterSpacing: 4, color: "#6b3fd9", marginTop: 8 }}>
              {page.og.kicker.toUpperCase()}
            </div>
          </div>
          <div style={{ display: "flex", width: 54, height: 5, borderRadius: 3, marginTop: 24, backgroundImage: "linear-gradient(90deg, #e27be0, #8a5cff 30%, #2dd4e6 65%, #6cc24a)" }} />
          <div style={{ display: "flex", fontSize: 19, fontWeight: 700, marginTop: 16, color: "#4a3d6e" }}>{page.og.footer}</div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Montserrat", data: await ogFont(300), weight: 300, style: "normal" },
        { name: "Montserrat", data: await ogFont(700), weight: 700, style: "normal" },
        { name: "Montserrat", data: await ogFont(800), weight: 800, style: "normal" },
      ],
    },
  );
  return compressOg(image);
}
