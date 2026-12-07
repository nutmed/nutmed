import CoursePage from "@/components/CoursePage";
import { courseBySlug } from "@/lib/courses";
import { buildCourseMetadata } from "@/lib/metadata";

// Título, descrição, canonical, Open Graph e Twitter. A imagem é /og/<slug>.jpg (lib/courses.ts).
const course = courseBySlug("atualizacao-periodizacao-nutricional-corrida")!;
export const metadata = buildCourseMetadata(course);

// Regenerada a cada 5 minutos (campanhas com data de fim entram e saem sozinhas).
export const revalidate = 300;

export default function Page() {
  return <CoursePage course={course} />;
}
