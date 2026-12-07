import TraineeLanding from "@/components/TraineeLanding";
import "@/components/trainee.css";
import { programBySlug } from "@/lib/courses";
import { buildCourseMetadata } from "@/lib/metadata";

// Título, descrição, canonical, Open Graph e Twitter. A imagem é /og/projeto-trainee.jpg (lib/courses.ts).
const page = programBySlug("projeto-trainee")!;
export const metadata = buildCourseMetadata(page);

export default function Page() {
  return <TraineeLanding page={page} showPending={process.env.NEXT_PUBLIC_SHOW_PENDING === "true"} />;
}
