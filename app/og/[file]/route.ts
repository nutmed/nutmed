import { choosers, courses, events, programs } from "@/lib/courses";
import { chooserOgImage, courseOgImage, eventOgImage, HOME_OG, homeOgImage, traineeOgImage } from "@/lib/og";

// Imagem de compartilhamento de cada LP num endereço fixo terminado em .jpg (/og/<slug>.jpg),
// gerada no build. O WhatsApp não mostrava a foto com o endereço padrão do Next
// (/<slug>/opengraph-image?<hash>), então as LPs usam este. Ver CLAUDE.md.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ file: HOME_OG.file }, ...[...courses, ...choosers, ...events, ...programs].map((c) => ({ file: `${c.slug}.jpg` }))];
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (file === HOME_OG.file) {
    const home = await homeOgImage();
    home.headers.set("Cache-Control", "public, max-age=3600, s-maxage=86400");
    return home;
  }
  const course = courses.find((c) => `${c.slug}.jpg` === file);
  const chooser = choosers.find((c) => `${c.slug}.jpg` === file);
  const event = events.find((e) => `${e.slug}.jpg` === file);
  const program = programs.find((p) => `${p.slug}.jpg` === file);
  if (!course && !chooser && !event && !program) return new Response("Not found", { status: 404 });
  const res = course
    ? await courseOgImage(course)
    : chooser
      ? await chooserOgImage(chooser)
      : event
        ? await eventOgImage(event)
        : await traineeOgImage(program!);
  res.headers.set("Cache-Control", "public, max-age=3600, s-maxage=86400");
  return res;
}
