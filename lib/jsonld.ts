import type { Course, CourseChooser, EventPage } from "@/content/types";
import { ORGANIZATION, SITE_URL } from "@/lib/site";

// Dados estruturados (schema.org) de uma LP: um curso com uma única instância (presencial ou EAD).
const hours = (c: Course) => c.stats.find((s) => s.label === "de carga horária")?.value.replace(/\D/g, "");
const startDate = (c: Course) => {
  const m = c.hero.chips.map((x) => x.label.match(/Início (\d{2})\/(\d{2})\/(\d{4})/)).find(Boolean);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : undefined;
};

export function courseJsonLd(course: Course) {
  const presencial = course.modality === "presencial";
  const h = hours(course);
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name:
      course.program === "atualizacao"
        ? `Curso de atualização: ${course.hero.title} ${course.hero.highlight}`
        : course.program === "preparatorio"
        ? `${course.hero.title} ${course.hero.highlight} (${presencial ? "presencial" : "EAD"})`
        : course.program === "mentoria"
        ? `Mentoria NutMed: ${course.hero.highlight}`
        : course.program === "mba"
        ? `${course.hero.title} ${course.hero.highlight} (EAD)`
        : `Pós-graduação ${presencial ? "presencial" : "EAD"} em ${course.hero.title.replace(/^Pós em /, "")} ${course.hero.highlight}`,
    description: course.seo.description,
    url: `${SITE_URL}/${course.slug}`,
    inLanguage: "pt-BR",
    educationalCredentialAwarded:
      course.program === "mentoria"
        ? "Certificado de 30 horas"
        : course.program === "preparatorio"
          ? "Certificado de conclusão"
          : course.program === "atualizacao"
            ? "Certificado de participação"
            : "Pós-graduação lato sensu",
    audience: { "@type": "EducationalAudience", educationalRole: "Nutricionistas" },
    provider: ORGANIZATION,
    hasCourseInstance: [
      {
        "@type": "CourseInstance",
        courseMode: presencial ? ["Onsite", "Online"] : "Online",
        ...(h ? { courseWorkload: `PT${h}H` } : {}),
        ...(startDate(course) ? { startDate: startDate(course) } : {}),
        ...(presencial
          ? { location: { "@type": "Place", name: "NutMed · Centro do Rio de Janeiro", address: ORGANIZATION.address } }
          : {}),
      },
    ],
  };
}

export function chooserJsonLd(chooser: CourseChooser) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: chooser.seo.title,
    itemListElement: chooser.options.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/${c.slug}` })),
  };
}

export function eventJsonLd(event: EventPage) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    description: event.seo.description,
    url: `${SITE_URL}/${event.slug}`,
    image: `${SITE_URL}/og/${event.slug}.jpg`,
    inLanguage: "pt-BR",
    startDate: event.startDate,
    endDate: event.endDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: event.venue.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: event.venue.street,
        addressLocality: event.venue.city,
        addressRegion: event.venue.region,
        addressCountry: "BR",
      },
    },
    organizer: ORGANIZATION,
    performer: event.speakers.map((s) => ({ "@type": "Person", name: s.name })),
    audience: { "@type": "Audience", audienceType: "Nutricionistas, médicos e estudantes da área da saúde" },
  };
}
