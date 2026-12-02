import EventLanding from "@/components/EventLanding";
import { eventBySlug } from "@/lib/courses";
import { buildCourseMetadata } from "@/lib/metadata";

// Título, descrição, canonical, Open Graph e Twitter. A imagem é /og/simposio-materno-infantil-2027.jpg (lib/courses.ts).
const event = eventBySlug("simposio-materno-infantil-2027")!;
export const metadata = buildCourseMetadata(event);

export default function Page() {
  return <EventLanding event={event} />;
}
