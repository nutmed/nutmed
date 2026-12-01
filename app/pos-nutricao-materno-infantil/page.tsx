import ModalityChooser from "@/components/ModalityChooser";
import { chooserBySlug } from "@/lib/courses";
import { buildCourseMetadata } from "@/lib/metadata";

// Endereço antigo do curso: desde 12/2026 há uma LP presencial e outra EAD. Esta página leva para a escolhida.
const chooser = chooserBySlug("pos-nutricao-materno-infantil")!;
export const metadata = buildCourseMetadata(chooser);

export default function Page() {
  return <ModalityChooser chooser={chooser} />;
}
