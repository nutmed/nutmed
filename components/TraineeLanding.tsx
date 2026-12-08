import type { CSSProperties } from "react";
import Image from "next/image";
import type { TraineePage } from "@/content/projeto-trainee";
import { SITE_URL } from "@/lib/site";
import Icon from "./Icon";
import LeadForm from "./LeadForm";
import Reveal from "./Reveal";
import ClinicPlan from "./ClinicPlan";
import { PracticeBadge } from "./CourseLanding";
import Testimonials from "./Testimonials";

// LP do Projeto Trainee com a identidade clara das artes do Trainee (pedido da Juliana, 07/12/2026):
// fundo claro com grão, luzes desfocadas bem suaves (rosa, violeta, ciano, verde), "PROJETO TRAINEE" numa caixa
// de linha branca, números em lista com tracinho degradê e nada de fundo escuro. Pegada mais "business".
// Formato curto de captação: formulário no início e no fim, sem preço, data de início, depoimentos ou FAQ.
// Estilos em components/trainee.css (prefixo .tr-), importados por app/projeto-trainee/page.tsx.

function TitleBox({ page, as: Tag = "h1", small = false, onColor = false }: { page: TraineePage; as?: "h1" | "h2"; small?: boolean; onColor?: boolean }) {
  return (
    <div className={`tr-title${small ? " tr-title--small" : ""}${onColor ? " tr-title--on-color" : ""}`}>
      <span className="tr-title__glow" aria-hidden="true" />
      <Tag className="tr-title__name">
        <span className="tr-title__a">Projeto</span>
        <span className="tr-title__b">Trainee</span>
        <span className="visually-hidden">: Atendimento em Nutrição Clínica</span>
      </Tag>
      <p className="tr-title__kicker">{page.hero.kicker}</p>
    </div>
  );
}

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <span className="tr-kicker">
      <i aria-hidden="true" />
      {children}
    </span>
  );
}

function jsonLd(page: TraineePage) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: page.name,
    description: page.seo.description,
    url: `${SITE_URL}/${page.slug}`,
    inLanguage: "pt-BR",
    provider: { "@type": "EducationalOrganization", name: "NutMed", sameAs: "https://nutmed.com.br" },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "onsite",
      startDate: page.schedule.startIso,
      location: {
        "@type": "Place",
        name: "Clínica-Escola NutMed",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Rua da Quitanda, 187",
          addressLocality: "Rio de Janeiro",
          addressRegion: "RJ",
          addressCountry: "BR",
        },
      },
    },
  };
}

export default function TraineeLanding({ page, showPending = false }: { page: TraineePage; showPending?: boolean }) {
  const formProps = { courseSlug: page.slug, courseName: page.name, conversionId: page.rdConversionId };

  return (
    <div className="tr">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(page)) }} />
      <Reveal />

      <header className="tr-header">
        <div className="container d-flex align-items-center justify-content-between">
          <a href="https://nutmed.com.br" aria-label="NutMed, cursos de nutrição" className="tr-header__logo">
            <Image src="/img/nutmed-logo.svg" alt="NutMed" width={112} height={70} priority />
          </a>
          <a href="#inscricao" className="btn-nm btn-nm--accent btn-nm--sm" data-cta="topo-form">
            Quero saber mais
          </a>
        </div>
      </header>

      <main>
        {/* HERO: caixa do nome, números ao lado da foto e formulário */}
        <section className="tr-hero tr-bg" id="inscricao">
          <span className="tr-glow tr-glow--pink" aria-hidden="true" />
          <span className="tr-glow tr-glow--violet" aria-hidden="true" />
          <span className="tr-glow tr-glow--cyan" aria-hidden="true" />
          <span className="tr-glow tr-glow--green" aria-hidden="true" />
          <div className="container">
            <div className="tr-hero__grid">
              <div className="tr-hero__head rise">
                <span className="tr-pill">Clínica-Escola NutMed</span>
                <div className="tr-title-wrap">
                  <TitleBox page={page} />
                  <PracticeBadge badge={page.badge} />
                </div>
                <p className="tr-hero__sub">{page.hero.subtitle}</p>
                <div className="tr-start">
                  <span className="tr-start__ic" aria-hidden="true">
                    <Icon name="calendar" size={22} />
                  </span>
                  <span>
                    <em>Próxima turma</em>
                    <strong>Início {page.schedule.start}</strong>
                  </span>
                  <span className="tr-start__sep" aria-hidden="true" />
                  <span className="tr-start__when">
                    Terças quinzenais
                    <br />
                    {page.schedule.hours}
                  </span>
                </div>
              </div>

              <div className="tr-hero__form">
                <LeadForm
                  {...formProps}
                  formId="form-hero"
                  title="Quero participar do Trainee"
                  subtitle="Deixe seu contato e nossa equipe envia as informações da próxima turma."
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAIXA ANIMADA DE TEMAS */}
        <div className="tr-marquee" aria-label="Temas praticados no Trainee">
          <div className="tr-marquee__track">
            {[0, 1].map((k) => (
              <span className="tr-marquee__group" key={k} aria-hidden={k === 1}>
                {page.topics.map((t) => (
                  <span className="tr-marquee__item" key={t}>
                    {t}
                    <i aria-hidden="true" />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* PARA QUEM É: seção aberta, sem bloco (variação entre as seções) */}
        <section className="tr-sec tr-paper" id="para-quem">
          <div className="container">
            <div className="row g-5 align-items-center">
              <div className="col-lg-5" data-reveal>
                <div className="tr-open-photo">
                  <div className="tr-open-photo__img">
                    <Image src={page.audience.image} alt={page.audience.imageAlt} fill sizes="(min-width: 992px) 460px, 90vw" />
                  </div>
                </div>
              </div>
              <div className="col-lg-7 ps-lg-5" data-reveal>
                <Kicker>Para quem é</Kicker>
                <h2 className="tr-h2">{page.audience.title}</h2>
                <p className="tr-lead">{page.audience.intro}</p>
                <ul className="tr-list">
                  {page.audience.bullets.map((b) => (
                    <li key={b}>
                      <i aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* COMO FUNCIONA */}
        <section className="tr-sec tr-lilac" id="como-funciona">
          <span className="tr-glow tr-glow--pink tr-glow--corner-l" aria-hidden="true" />
          <span className="tr-glow tr-glow--cyan tr-glow--corner" aria-hidden="true" />
          <div className="container">
            <div className="tr-head" data-reveal>
              <Kicker>Como funciona</Kicker>
              <h2 className="tr-h2">Do treinamento ao consultório, em 6 encontros</h2>
            </div>
            <ol className="tr-steps">
              {page.steps.map((s, i) => (
                <li key={s.title} data-reveal style={{ transitionDelay: `${i * 0.12}s` }}>
                  <span className="tr-steps__n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <em>{s.tag}</em>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
            <p className="tr-steps__when" data-reveal>
              <Icon name="clock" size={18} /> Início {page.schedule.start} · {page.schedule.days}, das {page.schedule.hours} · {page.schedule.place}
            </p>
          </div>
        </section>

        {/* CLÍNICA-ESCOLA: vídeo da supervisora + estrutura + fotos reais */}
        <section className="tr-sec tr-paper" id="clinica-escola">
          <div className="container">
            <div className="tr-panel row g-4 g-lg-5 align-items-center mx-0">
              <div className="col-lg-5 order-lg-2" data-reveal>
                <Kicker>Clínica-Escola</Kicker>
                <h2 className="tr-h2">{page.clinic.title}</h2>
                <p className="tr-lead">{page.clinic.text}</p>
                <ul className="tr-list tr-list--tight">
                  {page.clinic.bullets.map((b) => (
                    <li key={b}>
                      <i aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-lg-7 order-lg-1" data-reveal>
                <div className="tr-video">
                  <div className="tr-video__frame">
                    <video
                      src={page.clinic.video}
                      poster={page.clinic.poster}
                      controls
                      playsInline
                      preload="none"
                      aria-label="Vídeo da supervisora do Projeto Trainee na Clínica-Escola NutMed"
                    />
                  </div>
                  <div className="tr-gallery">
                    {page.clinic.gallery.map((g) => (
                      <div className="tr-gallery__item" key={g.src}>
                        <Image src={g.src} alt={g.alt} fill sizes="(min-width: 992px) 160px, 45vw" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <ClinicPlan
              kicker="Por dentro da Clínica-Escola"
              title="Prática real, com paciente de verdade"
              intro="Enquanto você atende no consultório, a turma acompanha pelo espelho e discute o caso na sala ao lado."
            />
          </div>
        </section>

        {/* DIFERENCIAIS: seção aberta, sem bloco */}
        <section className="tr-sec tr-bg" id="diferenciais">
          <span className="tr-glow tr-glow--pink tr-glow--corner-l" aria-hidden="true" />
          <span className="tr-glow tr-glow--green tr-glow--corner" aria-hidden="true" />
          <div className="container">
            <div className="tr-split tr-split--open">
              <div className="tr-split__color" data-reveal>
                <Kicker>Diferenciais</Kicker>
                <h2 className="tr-h2">Prática de verdade, com quem vive o consultório</h2>
                <div className="tr-split__photo">
                  <Image src={page.featuresImage.src} alt={page.featuresImage.alt} fill sizes="(min-width: 992px) 420px, 90vw" />
                </div>
                <ul className="tr-numbers tr-numbers--light">
                  {page.facts.map((f) => (
                    <li key={f.label}>
                      <b>
                        {f.value}
                        {f.unit && <small>{f.unit}</small>}
                      </b>
                      <span>{f.label}</span>
                    </li>
                  ))}
                  <li className="tr-numbers__sup">
                    <span className="tr-numbers__ic" aria-hidden="true">
                      <Icon name="users" size={22} />
                    </span>
                    <span>
                      <em>Supervisão</em>
                      {page.supervisors.join(" e ")}
                    </span>
                  </li>
                </ul>
              </div>
              <ul className="tr-features">
                {page.features.map((f, i) => (
                  <li key={f.title} style={{ ["--i" as string]: i } as CSSProperties}>
                    <span className="tr-features__ic" aria-hidden="true">
                      <Icon name={f.icon} size={22} />
                    </span>
                    <div>
                      <h3>{f.title}</h3>
                      <p>{f.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* DEPOIMENTOS EM VÍDEO (NutMED, 08/12/2026) */}
        {page.testimonials && (
          <section className="tr-sec tr-paper" id="depoimentos">
            <div className="container">
              <Testimonials
                items={page.testimonials.items}
                page={page.slug}
                heading={
                  <div className={`tr-testimonials__title ${page.testimonials.items.length > 1 ? "text-center mx-auto" : ""}`} data-reveal>
                    {page.testimonials.kicker && <Kicker>{page.testimonials.kicker}</Kicker>}
                    <h2 className="tr-h2">{page.testimonials.title}</h2>
                    {page.testimonials.intro && <p className="tr-lead">{page.testimonials.intro}</p>}
                  </div>
                }
              />
            </div>
          </section>
        )}

        {/* CTA FINAL */}
        <section className="tr-sec tr-final tr-bg" id="contato-final">
          <div className="container">
            <div className="tr-cta row g-4 g-lg-5 align-items-center mx-0">
              <span className="tr-glow tr-glow--pink" aria-hidden="true" />
              <span className="tr-glow tr-glow--cyan" aria-hidden="true" />
              <div className="col-lg-6" data-reveal>
                <div className="tr-final__head">
                  <span className="tr-pill">Vagas limitadas</span>
                  <TitleBox page={page} as="h2" small onColor />
                </div>
                <ul className="tr-final__facts">
                  <li>
                    <Icon name="calendar" size={20} /> Início {page.schedule.start} · {page.schedule.days}, das {page.schedule.hours}
                  </li>
                  <li>
                    <Icon name="pin" size={20} /> {page.schedule.place}
                  </li>
                  <li>
                    <Icon name="badge" size={20} /> 50h de prática com certificado
                  </li>
                </ul>
              </div>
              <div className="col-lg-6">
                <LeadForm
                  {...formProps}
                  formId="form-final"
                  title="Quero falar com a NutMed"
                  subtitle="Receba as informações da próxima turma, os valores e as condições do Trainee."
                />
              </div>
            </div>
          </div>
        </section>

        <section className="tr-other tr-paper" aria-label="Cursos da NutMed">
          <div className="container">
            <div className="tr-other__box">
              <div>
                <Kicker>Cursos NutMed</Kicker>
                <h2>Quer ir além da prática?</h2>
                <p>Veja as pós-graduações e MBAs da NutMed, presenciais e EAD.</p>
              </div>
              <a href="/" className="btn-nm btn-nm--accent" data-cta="outras-pos" data-keep-query>
                Conheça as pós <Icon name="arrow" size={18} />
              </a>
            </div>
          </div>
        </section>

        {showPending && page.pendingNotes.length > 0 && (
          <aside className="container py-4">
            <ul className="small text-muted">
              {page.pendingNotes.map((n) => (
                <li key={n}>A confirmar: {n}</li>
              ))}
            </ul>
          </aside>
        )}
      </main>

      <footer className="tr-footer">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-md-3">
              <Image src="/img/nutmed-logo.svg" alt="NutMed" width={96} height={60} />
            </div>
            <div className="col-md-9 text-md-end">
              <p className="tr-footer__addr">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Rua+da+Quitanda,+187,+Centro,+Rio+de+Janeiro+RJ"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="footer-endereco"
                >
                  <Icon name="pin" size={18} /> Rua da Quitanda, 187 · Centro · Rio de Janeiro (RJ)
                </a>
              </p>
              <p>
                PRONUTRI JFC Treinamento Profissional Ltda · CNPJ 07.704.449/0001-80 ·{" "}
                <a href="https://nutmed.com.br/politica-de-privacidade/" target="_blank" rel="noopener noreferrer">
                  Política de Privacidade
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
