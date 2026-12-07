import CourseLanding from "@/components/CourseLanding";
import MentoriaLanding from "@/components/MentoriaLanding";
import PrepLanding from "@/components/PrepLanding";
import UpdateLanding from "@/components/UpdateLanding";
import { activeCampaign } from "@/lib/campaign";
import { courseJsonLd } from "@/lib/jsonld";
import type { Course } from "@/content/types";

// Corpo padrão de toda LP: JSON-LD do curso + landing. Cada app/<slug>/page.tsx só escolhe o curso.
export default function CoursePage({ course }: { course: Course }) {
  // Notas internas ("A confirmar" etc.) só aparecem com NEXT_PUBLIC_SHOW_PENDING=true.
  const showPending = process.env.NEXT_PUBLIC_SHOW_PENDING === "true";
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd(course)) }} />
      {course.program === "atualizacao" ? (
        <UpdateLanding course={course} campaign={activeCampaign(course)} />
      ) : course.program === "mentoria" ? (
        <MentoriaLanding course={course} campaign={activeCampaign(course)} />
      ) : course.prep ? (
        <PrepLanding course={course} />
      ) : (
        <CourseLanding course={course} campaign={activeCampaign(course)} showPending={showPending} />
      )}
    </>
  );
}
